/* Opinie pacjentów z wizytówek Google obu łódzkich placówek (Romanowska 55N
   i Zgierska 249) oraz z profilu w ZnanyLekarz, stan na 2 września 2026.

   Cytaty są dosłowne - skracamy je wyłącznie do pełnych zdań, nigdy w połowie
   myśli. Daty zapisujemy bezwzględnie, choć Google pokazuje je względnie:
   "3 miesiące temu" wpisane na stałe w kod kłamie już po miesiącu.

   Każda opinia niesie swoje źródło, bo karta pokazuje jego znak - podpisanie
   cudzej recenzji nie tym serwisem, z którego pochodzi, byłoby wprowadzaniem
   pacjenta w błąd. */

export type KategoriaOpinii = 'endoskopia' | 'konsultacje' | 'kliniczne' | 'diagnostyka';

export type ZrodloOpinii = 'google' | 'znanylekarz';

export interface Opinia {
  autor: string;
  tekst: string;
  zrodlo: ZrodloOpinii;
  /** Liczba gwiazdek. Puste, gdy serwis jej nie podaje - wtedy karta pokazuje
      samo potwierdzenie wizyty zamiast zmyślonej piątki. */
  ocena?: number;
  /** Kiedy opinia powstała. Puste, gdy serwis nie podaje daty. */
  kiedy?: string;
  kategoria: KategoriaOpinii;
  /** Wizytówka, z której pochodzi opinia - przy sporze łatwiej ją odnaleźć.
      Opinie spoza Google nie są przypisane do konkretnego adresu. */
  placowka?: 'Romanowska 55N' | 'Zgierska 249';
}

export const OPINIE: Opinia[] = [
  {
    autor: 'Agata',
    tekst:
      'Profesjonalnie i terminowo. Miałam przeprowadzone badanie w znieczuleniu, zarówno pani dr Banasik jak i reszta zespołu medycznego zrobiła na mnie bardzo dobre wrażenie.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'sierpień 2026',
    kategoria: 'endoskopia',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'X Xyz',
    tekst:
      'Był to mój pierwszy w życiu zabieg kolonoskopii, w dodatku bez uśpienia, i obydwie Panie sprawiły, że czułam się wyjątkowo komfortowo pomimo tego, że sam zabieg z natury jest nieprzyjemny.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'czerwiec 2026',
    kategoria: 'endoskopia',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Anita Jędrychowicz',
    tekst:
      'Wiadomo, że badania endoskopowe nie należą do najprzyjemniejszych, ale cała opieka, jaką się jest otoczonym od wejścia, robi ogromną różnicę.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'czerwiec 2026',
    kategoria: 'endoskopia',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Emilia Nowosielska',
    tekst:
      'Pani Julia Banasik wspaniale wytłumaczyła, na czym polega i jak przebiega badanie. Bardzo delikatna i miła osoba, co przy pierwszej wizycie jest bardzo ważne.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'lipiec 2026',
    kategoria: 'endoskopia',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Iwona Rogulska',
    tekst: 'Pierwszy raz miałam gastroskopię. Pełen profesjonalizm. Polecam serdecznie.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'maj 2026',
    kategoria: 'endoskopia',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Krystian Rakowiecki',
    tekst:
      'Po raz pierwszy zostałem potraktowany nie jak kolejny pacjent, a osoba, która cierpi i szuka pomocy.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'maj 2026',
    kategoria: 'konsultacje',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Kamila Janio',
    tekst:
      'Personel jest uprzejmy, pomocny i wszystko dokładnie wyjaśnia, dzięki czemu człowiek czuje się zaopiekowany i spokojniejszy.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'lipiec 2026',
    kategoria: 'konsultacje',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Nina Zielinska',
    tekst:
      'Wizyta u lekarza zgodnie z czasem, wszystko dokładnie wyjaśnione. Na wszystkie pytania szczegółowa odpowiedź.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'czerwiec 2026',
    kategoria: 'konsultacje',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Mariola Płachta',
    tekst:
      'Pani Doktor wyróżnia się wysokim poziomem profesjonalizmu, wnikliwością i życzliwością.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'lipiec 2026',
    kategoria: 'konsultacje',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Tadeusz',
    tekst:
      'Pracujący tam lekarze są niezwykle mili, empatyczni i podchodzą do pacjentów z pełnym zaangażowaniem.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'maj 2026',
    kategoria: 'konsultacje',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Elena Niedzwiecka',
    tekst:
      'Już od wejścia można poczuć przyjazną atmosferę i pełen profesjonalizm. Personel recepcji jest bardzo uprzejmy, pomocny i życzliwy.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'sierpień 2026',
    kategoria: 'konsultacje',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Ola Ka',
    tekst:
      'Wszystkie informacje zostały przekazane wraz z ankietą, jeszcze przed rejestracją, dzięki czemu czułam się spokojnie i wiedziałam, czego się spodziewać.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'sierpień 2026',
    kategoria: 'konsultacje',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Tomasz Wasilewski',
    tekst:
      'Bardzo było miło rozmawiać z uśmiechniętą Panią na recepcji, która była bardzo pomocna. Wizyta bez opóźnienia to kolejny plus.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'lipiec 2026',
    kategoria: 'konsultacje',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Bożena Banasiak',
    tekst:
      'Bardzo miła, profesjonalna i sprawna obsługa pacjentów, gustowne, czyste wnętrza. Jestem bardzo zadowolona z wizyty.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'kwiecień 2026',
    kategoria: 'konsultacje',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Angelika Kowalska',
    tekst:
      'Czuję się naprawdę zaopiekowana podczas badania i leczenia klinicznego. Bardzo duże zaangażowanie ze strony lekarza i personelu. Stały kontakt z wyznaczoną osobą niezależnie od dnia i godziny.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: '2025',
    kategoria: 'kliniczne',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Ania Stachurska',
    tekst:
      'Kontakt z pracownikami przebiega sprawnie i szybko. Pracownicy kliniki są zarówno kompetentni, pomocni i serdeczni. Czuję się zaopiekowana zarówno pod względem medycznym, jak i emocjonalnym.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: '2024',
    kategoria: 'kliniczne',
    placowka: 'Romanowska 55N',
  },
  {
    autor: 'Joanna',
    tekst:
      'Pan doktor to prawdziwy lekarz, widzący w pacjencie drugiego człowieka, a nie przypadek kliniczny. Poświęcił mi bardzo dużo czasu. Weszłam zestresowana, wyszłam z zupełnie innym nastawieniem do życia.',
    zrodlo: 'znanylekarz',
    kategoria: 'kliniczne',
  },
  {
    autor: 'Beata Rosiak',
    tekst:
      'Świetny specjalista. Trafna diagnoza, krótki czas leczenia i mój problem zniknął. Empatyczne podejście do pacjenta.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'kwiecień 2026',
    kategoria: 'diagnostyka',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Julia Dębińska',
    tekst:
      'Trafiłam z problemami jelitowymi, gdzie wcześniej 3 innych gastroenterologów nie było w stanie mi pomóc. Dr Drozda się mną cudownie zajął.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: '2025',
    kategoria: 'diagnostyka',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Mariola Motyka',
    tekst:
      'Od samego wejścia czułam się zaopiekowana. Zespół, który mnie badał, pełen profesjonalizm. Dalsze zalecenia wg wskazań doktora.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: 'grudzień 2025',
    kategoria: 'diagnostyka',
    placowka: 'Zgierska 249',
  },
  {
    autor: 'Monika Bródka',
    tekst:
      'Przyjazne miejsce, jestem bardzo zadowolona. Przemiły i bardzo profesjonalny personel, w dodatku nie czekałam długo na badanie.',
    zrodlo: 'google',
    ocena: 5,
    kiedy: '2025',
    kategoria: 'diagnostyka',
    placowka: 'Zgierska 249',
  },
];

export const opinieDla = (kategoria: KategoriaOpinii): Opinia[] =>
  OPINIE.filter((o) => o.kategoria === kategoria);
