import { inject, Injectable, signal } from '@angular/core';
import { Location } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

export type Jezyk = 'pl' | 'en';

/* Pary adresów PL ↔ EN. Każda polska strona ma angielski odpowiednik 1:1.
   Od tej listy zależą flagi w nagłówku, hreflang, sitemap i pipe `lnk`.
   Segment ':slug' przechodzi bez zmian - slugi danych są wspólne dla obu języków. */
export const PARY_ADRESOW: readonly { pl: string; en: string }[] = [
  { pl: '/', en: '/en' },
  { pl: '/o-nas', en: '/en/about-us' },
  { pl: '/o-nas/zespol', en: '/en/about-us/team' },
  { pl: '/o-nas/zespol/:slug', en: '/en/about-us/team/:slug' },
  { pl: '/o-nas/wspolpracujemy', en: '/en/about-us/partners' },
  { pl: '/placowki', en: '/en/locations' },
  { pl: '/placowki/:slug', en: '/en/locations/:slug' },
  { pl: '/badania-kliniczne', en: '/en/clinical-trials' },
  { pl: '/badania-kliniczne/:slug', en: '/en/clinical-trials/:slug' },
  { pl: '/konsultacje-specjalistyczne', en: '/en/specialist-consultations' },
  { pl: '/konsultacje-specjalistyczne/:slug', en: '/en/specialist-consultations/:slug' },
  { pl: '/pracownia-endoskopii', en: '/en/endoscopy' },
  { pl: '/pracownia-endoskopii/gastroskopia', en: '/en/endoscopy/gastroscopy' },
  {
    pl: '/pracownia-endoskopii/gastroskopia-z-analgosedacja',
    en: '/en/endoscopy/gastroscopy-with-sedation',
  },
  {
    pl: '/pracownia-endoskopii/gastroskopia-znieczulenie-ogolne',
    en: '/en/endoscopy/gastroscopy-under-general-anaesthesia',
  },
  { pl: '/pracownia-endoskopii/kolonoskopia', en: '/en/endoscopy/colonoscopy' },
  {
    pl: '/pracownia-endoskopii/kolonoskopia-w-analgosedacji',
    en: '/en/endoscopy/colonoscopy-with-sedation',
  },
  {
    pl: '/pracownia-endoskopii/kolonoskopia-znieczulenie-ogolne',
    en: '/en/endoscopy/colonoscopy-under-general-anaesthesia',
  },
  { pl: '/badania-diagnostyczne', en: '/en/diagnostic-tests' },
  { pl: '/badania-diagnostyczne/:slug', en: '/en/diagnostic-tests/:slug' },
  { pl: '/cennik', en: '/en/prices' },
  { pl: '/wspolpraca', en: '/en/work-with-us' },
  { pl: '/kontakt', en: '/en/contact' },
  { pl: '/polityka-prywatnosci', en: '/en/privacy-policy' },
  { pl: '/regulamin-platnosci', en: '/en/online-payment-terms' },
  { pl: '/nie-znaleziono', en: '/en/not-found' },
];

/** Ścieżka bez query, fragmentu i końcowego ukośnika. */
export function czystaSciezka(url: string): string {
  return url.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
}

export function jezykZeSciezki(url: string): Jezyk {
  return /^\/en(\/|$)/.test(czystaSciezka(url)) ? 'en' : 'pl';
}

function dopasuj(wzorzec: string, sciezka: string): Record<string, string> | null {
  const w = wzorzec.split('/');
  const s = sciezka.split('/');
  if (w.length !== s.length) return null;
  const parametry: Record<string, string> = {};
  for (let i = 0; i < w.length; i++) {
    if (w[i].startsWith(':')) parametry[w[i]] = s[i];
    else if (w[i] !== s[i]) return null;
  }
  return parametry;
}

function wypelnij(wzorzec: string, parametry: Record<string, string>): string {
  return wzorzec
    .split('/')
    .map((seg) => parametry[seg] ?? seg)
    .join('/');
}

/** Obie wersje językowe strony albo null, gdy strona istnieje tylko po polsku. */
export function wersjeJezykowe(url: string): { pl: string; en: string } | null {
  const sciezka = czystaSciezka(url);
  for (const para of PARY_ADRESOW) {
    const p = dopasuj(para.pl, sciezka) ?? dopasuj(para.en, sciezka);
    if (p) return { pl: wypelnij(para.pl, p), en: wypelnij(para.en, p) };
  }
  return null;
}

@Injectable({ providedIn: 'root' })
export class Jezyki {
  private readonly router = inject(Router);

  /* Location.path() zna adres już przed pierwszą nawigacją i obcina base href
     (/amicare/ na GitHub Pages), więc pierwszy render od razu ma dobry język. */
  readonly sciezka = signal(czystaSciezka(inject(Location).path()));
  readonly jezyk = signal<Jezyk>(jezykZeSciezki(this.sciezka()));

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.sciezka.set(czystaSciezka(e.urlAfterRedirects));
        this.jezyk.set(jezykZeSciezki(e.urlAfterRedirects));
      });
  }

  /** Adres tej samej strony w danym języku; nieznany adres - strona główna tego języka. */
  adresW(jezyk: Jezyk): string {
    const wersje = wersjeJezykowe(this.sciezka());
    if (wersje) return wersje[jezyk];
    return jezyk === 'en' ? '/en' : '/';
  }
}

/** Polski adres (np. z pliku danych) w wersji dla danego języka. Fragment i query zostają. */
export function lokalizuj(adres: string, jezyk: Jezyk): string {
  if (jezyk === 'pl' || !adres.startsWith('/')) return adres;
  const m = adres.match(/^([^?#]*)(.*)$/)!;
  const wersje = wersjeJezykowe(m[1]);
  return wersje ? wersje.en + m[2] : adres;
}
