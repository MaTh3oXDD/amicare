/**
 * Zdjęcia tła w nagłówkach podstron.
 *
 * Każdy dział ma własną pulę - endoskopia pokazuje sprzęt i salę zabiegową,
 * konsultacje gabinety, diagnostyka pracownię. Przydział idzie po kolei
 * (indeks pozycji w danych), więc sąsiednie podstrony nigdy nie dostają tego
 * samego kadru, a raz przypisane zdjęcie nie zmienia się przy odświeżeniu -
 * inaczej prerender zapisywałby inny obraz niż widzi pacjent po wejściu.
 */

const GABINETY = [
  'images/przychodnia/gabinet-konsultacyjny.webp',
  'images/o-nas/gabinet.webp',
  'images/o-nas/recepcja.webp',
  'images/przychodnia/recepcja-detal.webp',
  'images/centrum-020.webp',
];

const ENDOSKOPIA = [
  'images/przychodnia/sala-endoskopowa.webp',
  'images/przychodnia/sprzet-endoskopowy.webp',
  'images/o-nas/endoskopia-sprzet.webp',
  'images/przychodnia/insuflator-co2.webp',
  'images/przychodnia/sala-zabiegowa.webp',
];

const DIAGNOSTYKA = [
  'images/przychodnia/sala-zabiegowa.webp',
  'images/przychodnia/sprzet-endoskopowy.webp',
  'images/o-nas/gabinet.webp',
  'images/przychodnia/recepcja-lada.webp',
  'images/centrum-015.webp',
];

export const PULE_ZDJEC = { GABINETY, ENDOSKOPIA, DIAGNOSTYKA };

/** Zdjęcie dla podstrony o podanej pozycji w liście danego działu. */
export function zdjecieTla(pula: readonly string[], indeks: number): string {
  return pula[((indeks % pula.length) + pula.length) % pula.length];
}
