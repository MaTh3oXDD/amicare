import {
  DIAGNOSTYKA,
  DiagnostykaEntry,
} from '../../badania-diagnostyczne/models/diagnostyka-data';
import {
  CennikPozycja,
  SPECJALIZACJE,
  SpecjalizacjaInfo,
} from '../../specjalizacja/models/specjalizacja-data';
import { SPECJALIZACJE_EN } from '../../../i18n/specjalizacje.en';
import { DIAGNOSTYKA_EN } from '../../../i18n/diagnostyka.en';

export interface CennikWiersz {
  usluga: string;
  cena: string;
  cenaWeekend?: string;
  /** Podstrona opisująca tę usługę. Brak = pozycja bez własnej strony. */
  link?: string;
}

export interface CennikGrupa {
  tytul: string;
  link: string;
  /** Czy w tej grupie ceny różnią się w weekend - decyduje o kolumnie w tabeli. */
  weekend: boolean;
  wiersze: CennikWiersz[];
}

export interface CennikSekcja {
  id: string;
  tytul: string;
  opis: string;
  /** Podpis linku do podstrony - konsultacja to nie badanie, więc nazwa się różni. */
  etykietaLinku: string;
  grupy: CennikGrupa[];
}

/* Usługa -> podstrona z opisem. Dopasowanie po pełnej nazwie, nie po przedrostku:
   pozycje spoza mapy zostają bez linku. */
const PODSTRONY: Record<string, string> = {
  Gastroskopia: '/pracownia-endoskopii/gastroskopia',
  'Gastroskopia (z testem na Helicobacter pylori)': '/pracownia-endoskopii/gastroskopia',
  'Gastroskopia w znieczuleniu analgosedacji': '/pracownia-endoskopii/gastroskopia-z-analgosedacja',
  'Gastroskopia w znieczuleniu analgosedacji (z testem na Helicobacter pylori)':
    '/pracownia-endoskopii/gastroskopia-z-analgosedacja',
  'Gastroskopia w znieczuleniu ogólnym': '/pracownia-endoskopii/gastroskopia-znieczulenie-ogolne',
  'Gastroskopia w znieczuleniu ogólnym (z testem na Helicobacter pylori)':
    '/pracownia-endoskopii/gastroskopia-znieczulenie-ogolne',
  Kolonoskopia: '/pracownia-endoskopii/kolonoskopia',
  'Kolonoskopia w znieczuleniu analgosedacji': '/pracownia-endoskopii/kolonoskopia-w-analgosedacji',
  'Kolonoskopia w znieczuleniu ogólnym': '/pracownia-endoskopii/kolonoskopia-znieczulenie-ogolne',
};

/* Usługi wykonywane przy konsultacji, które mają własną stronę w diagnostyce.
   Dopasowanie po przedrostku, bo wariantów USG jest kilkanaście i wszystkie
   opisuje jedna strona. */
const DIAGNOSTYCZNE: [RegExp, string][] = [
  [/^ekg /i, '/badania-diagnostyczne/badanie-ekg'],
  [/^usg /i, '/badania-diagnostyczne/badanie-usg'],
];

function podstronaDla(usluga: string): string | undefined {
  const nazwa = usluga.trim();
  return PODSTRONY[nazwa] ?? DIAGNOSTYCZNE.find(([wz]) => wz.test(nazwa))?.[1];
}

/* Dane źródłowe zapisują ceny raz jako "550zł", raz jako "550 zł".
   Ujednolicamy tylko na potrzeby wyświetlania - źródła zostają nietknięte. */
function cena(wartosc: string): string {
  return wartosc.replace(/(\d)\s*zł/g, '$1 zł');
}

const NAGLOWKI_ENDOSKOPII = ['Gastroskopia', 'Kolonoskopia', 'Kolonoskopia + Gastroskopia'];

/* Builder dostaje dane w danym języku (`spec`, `diag`) i zawsze dane polskie
   (`SPECJALIZACJE`, `DIAGNOSTYKA`). Linki i podział na sekcje liczymy z wersji
   polskiej, a teksty bierzemy z tej samej pozycji (ten sam indeks) w wersji
   językowej - dlatego pliki *.en.ts muszą trzymać kolejność 1:1. */
function wiersz(p: CennikPozycja, pPl: CennikPozycja): CennikWiersz {
  return {
    usluga: p.usluga,
    cena: cena(p.cena),
    cenaWeekend: p.cenaWeekend ? cena(p.cenaWeekend) : undefined,
    link: podstronaDla(pPl.usluga),
  };
}

function zbudujKonsultacje(spec: SpecjalizacjaInfo[]): CennikGrupa[] {
  return SPECJALIZACJE.flatMap((sPl, i) => {
    const s = spec[i];
    const indeksy = sPl.cenniki
      .map((t, j) => (NAGLOWKI_ENDOSKOPII.includes(t.naglowek ?? '') ? -1 : j))
      .filter((j) => j >= 0);
    if (!indeksy.length) return [];

    return [
      {
        tytul: s.nazwa,
        link: `/konsultacje-specjalistyczne/${sPl.slug}`,
        weekend: indeksy.some((j) => sPl.cenniki[j].weekend),
        wiersze: indeksy.flatMap((j) =>
          s.cenniki[j].pozycje.map((p, k) => wiersz(p, sPl.cenniki[j].pozycje[k])),
        ),
      },
    ];
  });
}

function zbudujEndoskopie(spec: SpecjalizacjaInfo[]): CennikGrupa[] {
  const i = SPECJALIZACJE.findIndex((s) => s.slug === 'gastroenterologia');
  if (i < 0) return [];
  const gastroPl = SPECJALIZACJE[i];
  const gastro = spec[i];

  return gastroPl.cenniki.flatMap((tPl, j) => {
    if (!NAGLOWKI_ENDOSKOPII.includes(tPl.naglowek ?? '')) return [];
    const t = gastro.cenniki[j];
    return [
      {
        tytul: t.naglowek ?? '',
        link: podstronaDla(tPl.naglowek ?? '') ?? '/pracownia-endoskopii',
        weekend: tPl.weekend,
        wiersze: t.pozycje.map((p, k) => wiersz(p, tPl.pozycje[k])),
      },
    ];
  });
}

function zbudujDiagnostyke(diag: DiagnostykaEntry[]): CennikGrupa[] {
  return diag.flatMap((d) => {
    const blok = d.bloki.find((b) => b.typ === 'cena');
    if (!blok || blok.typ !== 'cena') return [];

    return [
      {
        tytul: d.nazwa,
        link: `/badania-diagnostyczne/${d.slug}`,
        weekend: false,
        wiersze: [{ usluga: d.lead, cena: cena(blok.text) }],
      },
    ];
  });
}

function zbudujCennik(
  spec: SpecjalizacjaInfo[],
  diag: DiagnostykaEntry[],
  t: Record<'endoskopia' | 'konsultacje' | 'diagnostyka', Omit<CennikSekcja, 'id' | 'grupy'>>,
): CennikSekcja[] {
  return [
    { id: 'endoskopia', ...t.endoskopia, grupy: zbudujEndoskopie(spec) },
    { id: 'konsultacje', ...t.konsultacje, grupy: zbudujKonsultacje(spec) },
    { id: 'diagnostyka', ...t.diagnostyka, grupy: zbudujDiagnostyke(diag) },
  ].filter((s) => s.grupy.length);
}

export const CENNIK: CennikSekcja[] = zbudujCennik(SPECJALIZACJE, DIAGNOSTYKA, {
  endoskopia: {
    tytul: 'Pracownia endoskopii',
    opis: 'Gastroskopia i kolonoskopia w znieczuleniu miejscowym, analgosedacji lub znieczuleniu ogólnym.',
    etykietaLinku: 'opis badania',
  },
  konsultacje: {
    tytul: 'Konsultacje specjalistyczne',
    opis: 'Wizyty u specjalistów oraz badania wykonywane podczas konsultacji.',
    etykietaLinku: 'o specjalizacji',
  },
  diagnostyka: {
    tytul: 'Badania diagnostyczne i pakiety',
    opis: 'Pakiety diagnostyczne i terapie wyceniane indywidualnie.',
    etykietaLinku: 'co obejmuje',
  },
});

export const CENNIK_EN: CennikSekcja[] = zbudujCennik(SPECJALIZACJE_EN, DIAGNOSTYKA_EN, {
  endoskopia: {
    tytul: 'Endoscopy unit',
    opis: 'Gastroscopy and colonoscopy under local anaesthesia, sedation or general anaesthesia.',
    etykietaLinku: 'about the test',
  },
  konsultacje: {
    tytul: 'Specialist consultations',
    opis: 'Specialist visits and tests done during consultations.',
    etykietaLinku: 'about the specialty',
  },
  diagnostyka: {
    tytul: 'Diagnostic tests and packages',
    opis: 'Diagnostic packages and individually priced therapies.',
    etykietaLinku: 'what it includes',
  },
});

export const cennikDla = (jezyk: 'pl' | 'en'): CennikSekcja[] =>
  jezyk === 'en' ? CENNIK_EN : CENNIK;
