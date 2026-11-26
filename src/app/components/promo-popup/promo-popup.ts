import { Component, computed, effect, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, take } from 'rxjs/operators';
import { CENNIK } from '../../pages/cennik/models/cennik-data';
import { CenaPipe } from '../../utils/cena-pipe';
import { Jezyki } from '../../i18n/lang';
import { LnkPipe } from '../../i18n/lnk.pipe';

const STORAGE_KEY = 'amicare-promocja-dzien';
const OPEN_DELAY_MS = 1200;
/* Na badaniach klinicznych wyskakuje ankieta - dwa okna naraz to za dużo. */
const POMIJANE_SCIEZKI = ['/badania-kliniczne', '/en/clinical-trials'];

interface PozycjaPromocji {
  nazwa: string;
  /** Pełna nazwa usługi w cenniku - stamtąd bierzemy aktualną cenę. */
  usluga: string;
  dawniej: string;
}

/* Ceny sprzed obniżki. Nowe ceny czytamy z cennika, więc przy kolejnej zmianie
   popup nie pokaże innej kwoty niż /cennik. */
const PROMOCJA: PozycjaPromocji[] = [
  {
    nazwa: 'Gastroskopia',
    usluga: 'Gastroskopia w znieczuleniu analgosedacji (z testem na Helicobacter pylori)',
    dawniej: '900 zł',
  },
  {
    nazwa: 'Kolonoskopia',
    usluga: 'Kolonoskopia w znieczuleniu analgosedacji',
    dawniej: '1000 zł',
  },
  {
    nazwa: 'Kolonoskopia + gastroskopia',
    usluga: 'Kolonoskopia + Gastroskopia w znieczuleniu analgosedacji',
    dawniej: '1600 zł',
  },
];

const TEKSTY = {
  pl: {
    zamknij: 'Zamknij',
    tag: 'Pracownia endoskopii',
    tytul: 'Badania w analgosedacji taniej',
    lead: 'Obniżyliśmy ceny gastroskopii i kolonoskopii w znieczuleniu dożylnym. Badanie przechodzisz w płytkim śnie, bez bólu i dyskomfortu.',
    wczesniej: 'wcześniej ',
    teraz: 'teraz ',
    uwaga: 'Ceny w dni robocze. Romanowska 55N, Łódź.',
    zadzwon: 'Zadzwoń: 42 28 90 250',
    cennik: 'Zobacz pełny cennik',
    nazwy: {} as Partial<Record<string, string>>,
  },
  en: {
    zamknij: 'Close',
    tag: 'Endoscopy unit',
    tytul: 'Lower prices for tests under sedation',
    lead: 'We have reduced the prices of gastroscopy and colonoscopy under intravenous sedation. You go through the test in light sleep, without pain or discomfort.',
    wczesniej: 'was ',
    teraz: 'now ',
    uwaga: 'Weekday prices. Romanowska 55N, Łódź.',
    zadzwon: 'Call: +48 42 28 90 250',
    cennik: 'See the full price list',
    nazwy: {
      Gastroskopia: 'Gastroscopy',
      Kolonoskopia: 'Colonoscopy',
      'Kolonoskopia + gastroskopia': 'Colonoscopy + gastroscopy',
    } as Partial<Record<string, string>>,
  },
};

function dzisiaj(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

@Component({
  selector: 'app-promo-popup',
  imports: [RouterLink, CenaPipe, LnkPipe],
  templateUrl: './promo-popup.html',
  styleUrl: './promo-popup.scss',
})
export class PromoPopup {
  protected readonly pozycje = (() => {
    const wiersze = CENNIK.flatMap((s) => s.grupy).flatMap((g) => g.wiersze);
    return PROMOCJA.flatMap((p) => {
      const w = wiersze.find((x) => x.usluga === p.usluga);
      return w ? [{ nazwa: p.nazwa, dawniej: p.dawniej, cena: w.cena, link: w.link }] : [];
    });
  })();

  protected readonly otwarty = signal(false);

  private readonly jezyki = inject(Jezyki);
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');
  protected readonly t = computed(() => TEKSTY[this.jezyki.jezyk()]);

  private readonly router = inject(Router);
  private readonly dialogRef = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const dialog = this.dialogRef().nativeElement;
      if (this.otwarty()) {
        if (!dialog.open) dialog.showModal();
      } else if (dialog.open) {
        dialog.close();
      }
    });

    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return;

    /* Pierwsza nawigacja poza pominiętymi ścieżkami - raz na dzień kalendarzowy. */
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        filter(
          (e) =>
            !POMIJANE_SCIEZKI.includes(e.urlAfterRedirects.split(/[?#]/)[0].replace(/\/+$/, '')),
        ),
        take(1),
      )
      .subscribe(() => this.sprobujOtworzyc());
  }

  private sprobujOtworzyc(): void {
    if (!this.pozycje.length) return;
    const dzien = dzisiaj();
    try {
      if (localStorage.getItem(STORAGE_KEY) === dzien) return;
      localStorage.setItem(STORAGE_KEY, dzien);
    } catch {
      return;
    }
    window.setTimeout(() => this.otwarty.set(true), OPEN_DELAY_MS);
  }

  protected zamknij(): void {
    this.otwarty.set(false);
  }

  protected onBackdropClick(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) this.zamknij();
  }
}
