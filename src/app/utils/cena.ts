/** Twarda spacja - trzyma kwotę razem z walutą, gdy kolumna cen jest wąska. */
const NBSP = ' ';

/**
 * Znormalizowany zapis ceny. Dane cennika pisane są ręcznie, więc trafiają się
 * w nich "550zł" obok "300 zł" - waluta raz przykleja się do liczby, raz nie.
 * Formatter sprowadza wszystkie zapisy do jednego wzoru i wiąże kwotę z "zł"
 * twardą spacją, żeby waluta nigdy nie spadła do następnego wiersza.
 *
 * Krótkie ceny (kwota, zakres, "od ... do ...") sklejamy w całości - to jedna
 * liczba do porównania, nie zdanie. Opisowe ("ustalana indywidualnie po
 * pierwszej wizycie") zostawiamy łamliwe, inaczej rozpychają tabelę.
 */
export function formatujCene(cena: string): string {
  const zwykleSpacje = cena.replace(/ /g, ' ').trim();

  const znormalizowana = zwykleSpacje
    // "550zł" -> "550 zł"
    .replace(/(\d)\s*zł/g, '$1 zł')
    // "1100-1400" -> "1100-1400" z półpauzą, bez spacji wokół
    .replace(/(\d)\s*[-–]\s*(\d)/g, '$1–$2');

  const krotka = znormalizowana.length <= 18 && !znormalizowana.includes('(');

  return krotka
    ? znormalizowana.replace(/ /g, NBSP)
    : znormalizowana.replace(/ zł/g, `${NBSP}zł`);
}
