/*
 * Pełne stanowisko z `Doctor.title` bywa zdaniem ("Lekarz specjalista w zakresie
 * medycyny internistycznej, gastroenterologii oraz chorób zakaźnych"). W <title>
 * to ~150 znaków, z czego Google pokazuje ~60 - nazwisko i specjalizacja giną.
 *
 * Skracamy do wiodącej specjalizacji, ale zostawiamy słowo "specjalista": bez
 * niego zostaje sam dopełniacz ("Chirurgii ogólnej") i tytuł przestaje być zdaniem.
 */
const PRZEDROSTKI: [RegExp, string][] = [
  [/^Lekarz specjalist(a|ka) w zakresie\s+/i, 'specjalist$1 '],
  [/^Specjalist(a|ka) w zakresie\s+/i, 'specjalist$1 '],
  [/^Specjalist(a|ka) w dziedzinie\s+/i, 'specjalist$1 '],
  [/^Lekarz specjalist(a|ka)\s+/i, 'specjalist$1 '],
  [/^Dyplomowan[ya]\s+/i, ''],
];

/** Pierwszy człon wyliczenia - "A, B oraz C" i "A i B" zwracają samo A.
    Kropka tnie tylko przed wielką literą, żeby nie rozcinać skrótów ("ds. usług"). */
const SEPARATOR = /,|\||\.\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])|\.$|\soraz\s|\si\s(?=[a-ząćęłńóśźż])/;

export function krotkaSpecjalizacja(tytul: string, maks = 40): string {
  let t = tytul.trim();
  for (const [wzor, zamiennik] of PRZEDROSTKI) {
    if (wzor.test(t)) {
      t = t.replace(wzor, zamiennik);
      break;
    }
  }
  t = t.split(SEPARATOR)[0].trim();
  /* "Otolaryngologia - w szczególności dziecięca" -> "Otolaryngologia" */
  t = t.replace(/\s+-\s+.*$/, '').trim();
  if (t.length > maks) t = t.slice(0, maks).replace(/\s+\S*$/, '');
  return t;
}
