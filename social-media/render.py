"""Render slajdów social media AmiCare: HTML -> PNG + kontrola jakości.

Uruchom z katalogu projektu:
    python social-media/render.py                # wszystko
    python social-media/render.py --only 12-11    # tylko foldery pasujące do tekstu
    python social-media/render.py --check         # sama kontrola, bez zapisu PNG

Sprawdza każdy slajd:
  - czy tekst jest w Source Serif 4, waga 600, bez kursywy,
  - czy w HTML nie ma kolorów spoza palety strony (złoto, beże, czerń...),
  - czy zdjęcia nie są za mocno przycięte ani rozciągnięte ponad rozdzielczość.
Po renderze zapisuje galerię social-media/_podglad/index.html.
"""

from __future__ import annotations

import argparse
import asyncio
import html
import json
import re
import sys
import time
from dataclasses import dataclass, field
from pathlib import Path

from playwright.async_api import Browser, async_playwright

ROOT = Path(__file__).resolve().parent
WIDTH, HEIGHT = 1080, 1350

# Zdjęcie jest "za mocno ucięte", gdy na slajdzie widać mniej niż tę część kadru.
MIN_VISIBLE_AREA = 0.40
# Powiększenie ponad natywną rozdzielczość, przy którym zdjęcie robi się miękkie.
MAX_UPSCALE = 1.6

BANNED_COLORS = {
    "#c8b07a": "szampańskie złoto", "#e3d3a8": "jasne złoto", "#f3eee5": "kość słoniowa",
    "#f8f5ef": "kość słoniowa", "#e6dccb": "beż", "#cdbfa8": "beż", "#b98b5c": "dąb",
    "#c4935e": "dąb", "#e2c29a": "dąb", "#121418": "czerń", "#000000": "czerń",
    "#2fae9c": "turkus", "#efe6d6": "beż",
}

MONTHS = {"09": "Wrzesień", "10": "Październik", "11": "Listopad", "12": "Grudzień"}

C = {"ok": "\033[32m", "warn": "\033[33m", "err": "\033[31m", "dim": "\033[90m", "b": "\033[1m", "x": "\033[0m"}


@dataclass
class Result:
    html: Path
    png: Path
    issues: list[tuple[str, str]] = field(default_factory=list)  # (poziom, opis)
    seconds: float = 0.0

    @property
    def level(self) -> str:
        levels = {lvl for lvl, _ in self.issues}
        return "err" if "err" in levels else "warn" if "warn" in levels else "ok"


# JS uruchamiany na wyrenderowanej stronie: typografia i geometria zdjęć.
INSPECT_JS = r"""
async ({W, H}) => {
  const out = {fonts: [], images: [], fontLoaded: document.fonts.check('600 40px "Source Serif 4"')};

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!el || seen.has(el) || !walker.currentNode.textContent.trim()) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    out.fonts.push({text: walker.currentNode.textContent.trim().slice(0, 40),
                    family: cs.fontFamily, weight: cs.fontWeight, style: cs.fontStyle});
  }

  // Układ tekstu: bloki poza slajdem, ucięte przez overflow:hidden, nachodzące na siebie.
  out.layout = [];
  const blocks = [];
  for (const el of seen) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const rects = [...range.getClientRects()].filter(r => r.width > 1 && r.height > 1);
    if (!rects.length) continue;
    const box = rects.reduce((a, r) => ({left: Math.min(a.left, r.left), top: Math.min(a.top, r.top),
      right: Math.max(a.right, r.right), bottom: Math.max(a.bottom, r.bottom)}),
      {left: 1e9, top: 1e9, right: -1e9, bottom: -1e9});
    const label = el.textContent.trim().replace(/\s+/g, ' ').slice(0, 32);
    if (box.left < -2 || box.top < -2 || box.right > W + 2 || box.bottom > H + 2) {
      out.layout.push(`tekst wychodzi poza slajd: „${label}”`);
    }
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (cs.overflow === 'hidden' || cs.overflowY === 'hidden' || cs.overflowX === 'hidden') {
        const pr = p.getBoundingClientRect();
        if (box.bottom > pr.bottom + 3 || box.right > pr.right + 3 || box.top < pr.top - 3 || box.left < pr.left - 3) {
          out.layout.push(`tekst ucięty przez kontener: „${label}”`);
        }
        break;
      }
    }
    blocks.push({el, rects, label});
  }
  for (let i = 0; i < blocks.length; i++) {
    for (let j = i + 1; j < blocks.length; j++) {
      const a = blocks[i], b = blocks[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      let hit = false;
      for (const ra of a.rects) for (const rb of b.rects) {
        const w = Math.min(ra.right, rb.right) - Math.max(ra.left, rb.left);
        const h = Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top);
        // pola linii są wyższe niż glify, więc liczy się dopiero wyraźne pokrycie
        if (w > 8 && h > 0.4 * Math.min(ra.height, rb.height)) hit = true;
      }
      if (hit) out.layout.push(`tekst nachodzi na siebie: „${a.label}” i „${b.label}”`);
    }
  }

  const load = src => new Promise(res => {
    const im = new Image();
    im.onload = () => res({w: im.naturalWidth, h: im.naturalHeight});
    im.onerror = () => res(null);
    im.src = src;
  });

  const candidates = [];
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (el.tagName === 'IMG' && el.currentSrc && !el.currentSrc.startsWith('data:')) {
      candidates.push({el, src: el.currentSrc, fit: cs.objectFit, kind: 'img'});
    }
    // tylko prawdziwe pliki zdjęć; faktury SVG (data:, #filtr) pomijamy
    const layers = [...cs.backgroundImage.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map(m => m[1]);
    const sizes = cs.backgroundSize.split(',');
    layers.forEach((src, i) => {
      if (!/\.(webp|png|jpe?g|avif)(\?|#|$)/i.test(src) || src.startsWith('data:')) return;
      candidates.push({el, src, fit: (sizes[i] || sizes[0]).trim(), kind: 'bg',
                       clip: cs.webkitBackgroundClip || cs.backgroundClip});
    });
  }

  for (const c of candidates) {
    const r = c.el.getBoundingClientRect();
    if (r.width < 40 || r.height < 40) continue;
    const nat = await load(c.src);
    const name = decodeURIComponent(c.src.split('/').pop());
    if (!nat) { out.images.push({name, missing: true}); continue; }

    // skala, w jakiej zdjęcie wypełnia element
    let sx, sy;
    const fit = (c.fit || '').trim();
    if (fit === 'cover' || fit === '') { sx = sy = Math.max(r.width / nat.w, r.height / nat.h); }
    else if (fit === 'contain') { sx = sy = Math.min(r.width / nat.w, r.height / nat.h); }
    else if (fit === 'fill' || fit === '100% 100%') { sx = r.width / nat.w; sy = r.height / nat.h; }
    else if (fit === 'auto' || fit === 'none' || fit === 'auto auto') { sx = sy = 1; }
    else {
      const parts = fit.split(/\s+/);
      const px = (v, box, natural) => v.endsWith('%') ? box * parseFloat(v) / 100 / natural
                                   : v.endsWith('px') ? parseFloat(v) / natural : null;
      sx = px(parts[0], r.width, nat.w);
      sy = parts[1] && parts[1] !== 'auto' ? px(parts[1], r.height, nat.h) : sx;
      if (sx == null || sy == null) { sx = sy = Math.max(r.width / nat.w, r.height / nat.h); }
    }

    // część elementu widoczna na slajdzie
    const vw = Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0));
    const vh = Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0));
    const shownW = Math.min(vw, nat.w * sx), shownH = Math.min(vh, nat.h * sy);
    out.images.push({
      name, kind: c.kind, textClip: c.clip === 'text',
      natural: [nat.w, nat.h], box: [Math.round(r.width), Math.round(r.height)],
      visibleArea: (shownW * shownH) / (nat.w * sx * nat.h * sy),
      upscale: Math.max(sx, sy), distortion: Math.abs(sx - sy) / Math.max(sx, sy),
    });
  }
  return out;
}
"""


def find_slides(only: str | None) -> list[Path]:
    slides = sorted(ROOT.glob("2026-*/*/html/*.html")) + sorted(ROOT.glob("2026-*/dodatkowe/*/html/*.html"))
    slides = [p for p in slides if p.parent.parent.name != "dodatkowe"]
    if only:
        slides = [p for p in slides if only in str(p.relative_to(ROOT)).replace("\\", "/")]
    return slides


def lint_source(path: Path) -> list[tuple[str, str]]:
    src = path.read_text(encoding="utf-8").lower()
    issues = []
    for hexc, name in BANNED_COLORS.items():
        if hexc in src:
            issues.append(("warn", f"kolor spoza palety strony: {hexc} ({name})"))
    if "source+serif+4" not in src and "source serif 4" not in src:
        issues.append(("err", "brak czcionki Source Serif 4 w pliku"))
    return issues


async def render_one(browser: Browser, path: Path, write_png: bool) -> Result:
    started = time.perf_counter()
    png = path.parent.parent / "png" / (path.stem + ".png")
    res = Result(path, png, lint_source(path))
    page = await browser.new_page(viewport={"width": WIDTH, "height": HEIGHT}, device_scale_factor=1)
    try:
        for attempt in range(3):
            await page.goto(path.as_uri(), wait_until="networkidle", timeout=45_000)
            await page.evaluate("document.fonts.ready.then(() => true)")
            data = await page.evaluate(INSPECT_JS, {"W": WIDTH, "H": HEIGHT})
            if data["fontLoaded"]:
                break
            await asyncio.sleep(1.5)
        else:
            res.issues.append(("err", "Source Serif 4 się nie załadował (brak sieci?) – PNG pominięty"))
            return res

        bad_fonts = {(f["family"].split(",")[0].strip("'\" "), f["weight"], f["style"])
                     for f in data["fonts"]
                     if "source serif 4" not in f["family"].lower() or f["weight"] != "600" or f["style"] != "normal"}
        for family, weight, style in sorted(bad_fonts):
            res.issues.append(("warn", f"tekst w {family} {weight} {style} – ma być Source Serif 4 600 normal"))

        for msg in dict.fromkeys(data["layout"]):
            res.issues.append(("err", msg))

        for im in data["images"]:
            if im.get("missing"):
                res.issues.append(("err", f"zdjęcie się nie wczytało: {im['name']}"))
                continue
            if im["textClip"]:
                continue  # zdjęcie w literach – przycięcie jest celowe
            if im["visibleArea"] < MIN_VISIBLE_AREA:
                res.issues.append(("warn", f"{im['name']}: widać tylko {im['visibleArea']:.0%} kadru – za mocno ucięte?"))
            if im["upscale"] > MAX_UPSCALE:
                res.issues.append(("warn", f"{im['name']}: powiększone {im['upscale']:.1f}x ponad oryginał {im['natural'][0]}×{im['natural'][1]} – będzie miękkie"))
            if im["distortion"] > 0.03:
                res.issues.append(("err", f"{im['name']}: zdjęcie rozciągnięte nierówno ({im['distortion']:.0%})"))

        if write_png:
            png.parent.mkdir(parents=True, exist_ok=True)
            await page.screenshot(path=str(png), clip={"x": 0, "y": 0, "width": WIDTH, "height": HEIGHT})
    except Exception as exc:  # noqa: BLE001 – raportujemy każdy błąd slajdu, reszta renderuje się dalej
        res.issues.append(("err", f"błąd renderu: {exc.__class__.__name__}: {exc}"))
    finally:
        await page.close()
        res.seconds = time.perf_counter() - started
    return res


def print_result(r: Result, done: int, total: int) -> None:
    rel = r.html.relative_to(ROOT).as_posix().replace("/html/", " / ").removesuffix(".html")
    mark = {"ok": f"{C['ok']}✓{C['x']}", "warn": f"{C['warn']}!{C['x']}", "err": f"{C['err']}✗{C['x']}"}[r.level]
    print(f" {mark} {C['dim']}{done:>3}/{total}{C['x']}  {rel}  {C['dim']}{r.seconds:.1f}s{C['x']}")
    for lvl, msg in r.issues:
        print(f"       {C[lvl]}{msg}{C['x']}")


def write_gallery(results: list[Result]) -> Path:
    out_dir = ROOT / "_podglad"
    out_dir.mkdir(exist_ok=True)
    groups: dict[str, dict[str, list[Result]]] = {}
    for r in results:
        post_dir = r.html.parent.parent
        month_dir = post_dir.parent if post_dir.parent.name != "dodatkowe" else post_dir.parent.parent
        post = post_dir.name if post_dir.parent.name != "dodatkowe" else f"dodatkowe / {post_dir.name}"
        groups.setdefault(month_dir.name, {}).setdefault(post, []).append(r)

    sections = []
    for month in sorted(groups):
        label = MONTHS.get(month[5:7], month)
        posts = []
        for post in sorted(groups[month], key=lambda p: (p.startswith("dodatkowe"), p)):
            slides = sorted(groups[month][post], key=lambda r: r.html.stem)
            cards = []
            for r in slides:
                img = Path("..", r.png.relative_to(ROOT)).as_posix()
                notes = "".join(f'<li class="{lvl}">{html.escape(msg)}</li>' for lvl, msg in r.issues)
                cards.append(
                    f'<figure class="slide {r.level}"><a href="{img}" target="_blank">'
                    f'<img src="{img}?v={int(time.time())}" loading="lazy" alt="{html.escape(r.html.stem)}"></a>'
                    f'<figcaption>{html.escape(r.html.stem.replace("-", " "))}</figcaption>'
                    f'{"<ul>" + notes + "</ul>" if notes else ""}</figure>'
                )
            n_issues = sum(len(r.issues) for r in slides)
            status = f'<span class="count">{n_issues} uwag</span>' if n_issues else '<span class="count clean">bez uwag</span>'
            posts.append(f'<article class="post"><header><h3>{html.escape(post)}</h3>{status}</header>'
                         f'<div class="strip">{"".join(cards)}</div></article>')
        sections.append(f'<section><h2>{label} 2026</h2>{"".join(posts)}</section>')

    total_issues = sum(len(r.issues) for r in results)
    page = f"""<!doctype html><html lang="pl"><head><meta charset="utf-8">
<title>Podgląd karuzel AmiCare</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600&display=swap" rel="stylesheet">
<style>
:root {{ --kobalt:#1d3f78; --stal:#3d5c94; --zielen:#57b33a; --zielen-ink:#3e8424; --porcelana:#f5f7fa;
        --mgla:#dee5ee; --ink:#1a2333; --ink-soft:#4a566b; --warn:#9a6a00; --err:#b3261e; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--porcelana); color:var(--ink); font-family:'Source Serif 4',Georgia,serif; font-weight:600; }}
.top {{ background:var(--kobalt); color:var(--porcelana); padding:48px 16px 40px; }}
.top div, main {{ max-width:1320px; margin:0 auto; }}
.top h1 {{ margin:0 0 8px; font-size:clamp(28px,4vw,44px); line-height:1.1; }}
.top p {{ margin:0; color:#c9d5e6; font-size:17px; }}
main {{ padding:8px 16px 80px; }}
h2 {{ font-size:30px; color:var(--kobalt); margin:56px 0 8px; padding-bottom:12px; border-bottom:2px solid var(--mgla); }}
.post {{ margin:28px 0; }}
.post header {{ display:flex; align-items:baseline; gap:14px; flex-wrap:wrap; }}
.post h3 {{ margin:0; font-size:20px; }}
.count {{ font-size:14px; color:var(--warn); }}
.count.clean {{ color:var(--zielen-ink); }}
.strip {{ display:flex; gap:16px; overflow-x:auto; padding:14px 2px 10px; scroll-snap-type:x mandatory; }}
.slide {{ margin:0; flex:0 0 230px; scroll-snap-align:start; }}
.slide img {{ width:230px; aspect-ratio:1080/1350; display:block; border-radius:6px; background:var(--mgla);
             box-shadow:0 1px 2px rgba(29,63,120,.12), 0 8px 24px rgba(29,63,120,.10); }}
.slide.warn img {{ outline:3px solid #e2b33c; outline-offset:2px; }}
.slide.err img {{ outline:3px solid var(--err); outline-offset:2px; }}
.slide a:focus-visible img {{ outline:3px solid var(--zielen); outline-offset:3px; }}
figcaption {{ font-size:14px; color:var(--ink-soft); margin-top:8px; }}
.slide ul {{ margin:6px 0 0; padding-left:16px; font-size:13px; line-height:1.35; }}
.slide li.warn {{ color:var(--warn); }} .slide li.err {{ color:var(--err); }}
</style></head><body>
<div class="top"><div><h1>Podgląd karuzel AmiCare</h1>
<p>{len(results)} slajdów, {total_issues} uwag. Kliknij slajd, żeby otworzyć pełny rozmiar.</p></div></div>
<main>{"".join(sections)}</main></body></html>"""
    target = out_dir / "index.html"
    target.write_text(page, encoding="utf-8")
    (out_dir / "raport.json").write_text(json.dumps(
        [{"slajd": r.html.relative_to(ROOT).as_posix(), "uwagi": [m for _, m in r.issues]} for r in results if r.issues],
        ensure_ascii=False, indent=2), encoding="utf-8")
    return target


async def main() -> int:
    ap = argparse.ArgumentParser(description="Render i kontrola slajdów AmiCare")
    ap.add_argument("--only", help="renderuj tylko ścieżki zawierające ten tekst, np. 2026-12 albo 17-11")
    ap.add_argument("--check", action="store_true", help="tylko kontrola, bez zapisu PNG")
    ap.add_argument("--workers", type=int, default=4, help="ile slajdów naraz (domyślnie 4)")
    args = ap.parse_args()

    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    slides = find_slides(args.only)
    if not slides:
        print("Nie znaleziono slajdów.")
        return 1

    print(f"\n{C['b']}AmiCare – render karuzel{C['x']}  {C['dim']}{len(slides)} slajdów, {args.workers} naraz{C['x']}\n")
    started = time.perf_counter()
    results: list[Result] = []
    async with async_playwright() as pw:
        try:
            browser = await pw.chromium.launch(channel="chrome")
        except Exception:  # noqa: BLE001 – brak zainstalowanego Chrome, spróbuj Chromium z Playwright
            browser = await pw.chromium.launch()
        sem = asyncio.Semaphore(args.workers)

        async def worker(p: Path) -> None:
            async with sem:
                r = await render_one(browser, p, not args.check)
            results.append(r)
            print_result(r, len(results), len(slides))

        await asyncio.gather(*(worker(p) for p in slides))
        await browser.close()

    # Galeria zawsze pokazuje wszystkie slajdy: nierenderowane teraz biorą uwagi z poprzedniego raportu.
    if args.only:
        previous = {}
        report = ROOT / "_podglad" / "raport.json"
        if report.exists():
            previous = {e["slajd"]: e["uwagi"] for e in json.loads(report.read_text(encoding="utf-8"))}
        done = {r.html for r in results}
        for p in find_slides(None):
            if p not in done:
                rel = p.relative_to(ROOT).as_posix()
                results.append(Result(p, p.parent.parent / "png" / (p.stem + ".png"),
                                      [("warn", m) for m in previous.get(rel, [])]))
        results_run = [r for r in results if r.html in done]
    else:
        results_run = results

    ok = sum(r.level == "ok" for r in results_run)
    warn = sum(r.level == "warn" for r in results_run)
    err = sum(r.level == "err" for r in results_run)
    gallery = write_gallery(results)
    print(f"\n{C['b']}Gotowe w {time.perf_counter() - started:.0f}s{C['x']}  "
          f"{C['ok']}{ok} bez uwag{C['x']}  {C['warn']}{warn} z ostrzeżeniami{C['x']}  {C['err']}{err} z błędami{C['x']}")
    print(f"Podgląd: {gallery}\n")
    return 1 if err else 0


if __name__ == "__main__":
    sys.exit(asyncio.run(main()))
