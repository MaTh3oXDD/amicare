export interface CennikPozycja {
  usluga: string;
  cena: string;
  cenaWeekend?: string;
}

export interface CennikTabela {
  naglowek?: string;
  weekend: boolean;
  pozycje: CennikPozycja[];
}

export interface Kafelek {
  nazwa: string;
  opis: string;
  link: string;
}

export interface SpecjalizacjaInfo {
  slug: string;
  nazwa: string;
  opis: string[];
  listy?: { tytul: string; punkty: string[] }[];
  kafelkiNaglowek?: string;
  kafelki?: Kafelek[];
  cenniki: CennikTabela[];
  lekarze: string[];
}

export const SPECJALIZACJE: SpecjalizacjaInfo[] = [
  {
    slug: 'gastroenterologia',
    nazwa: 'Gastroenterologia',
    opis: [
      'Konsultacje gastroenterologiczne, diagnostyka endoskopowa i leczenie chorób przewodu pokarmowego - u dzieci i dorosłych. Konsultację i badanie endoskopowe można umówić w jednym miejscu, przy ul. Romanowskiej 55N.',
      'Specjalizujemy się w diagnostyce schorzeń przełyku, żołądka, jelita cienkiego i grubego, takich jak m.in. refluks, choroba wrzodowa, zespół jelita drażliwego (IBS), nieswoiste choroby zapalne jelit (np. choroba Crohna, wrzodziejące zapalenie jelita grubego), a także w profilaktyce i wczesnym wykrywaniu zmian nowotworowych.',
      'Prowadzimy konsultacje gastroenterologiczne dla dorosłych i dla dzieci. Podczas wizyty lekarz przeprowadza szczegółowy wywiad, analizuje wyniki badań oraz planuje dalszą diagnostykę lub leczenie.',
      'Prowadzimy również leczenie biologiczne. Polega ono na podawaniu preparatów biologicznych, które zmniejszają odpowiedź zapalną w organizmie - łagodzą objawy i zatrzymują dalszy rozwój choroby. Terapia jest przeznaczona dla pacjentów z zaawansowanymi chorobami autoimmunologicznymi, opornymi na leczenie konwencjonalne, którzy nie mogą wziąć udziału w badaniach klinicznych.',
      'W AmiCare stosujemy dwa preparaty: Yuflyma (adalimumab) i Remsima (infliksymab). Cały proces przebiega zgodnie z aktualnymi wytycznymi, pod nadzorem lekarzy specjalistów z doświadczeniem w tym zakresie. Koszt ustalamy indywidualnie po pierwszej wizycie u specjalisty.',
    ],
    listy: [
      {
        tytul: 'W naszej pracowni endoskopii wykonujemy',
        punkty: [
          'gastroskopię (badanie górnego odcinka przewodu pokarmowego)',
          'kolonoskopię (badanie jelita grubego)',
        ],
      },
      {
        tytul: 'Formy znieczulenia',
        punkty: [
          'znieczulenie miejscowe (z użyciem lidokainy)',
          'analgosedacja (sedacja dożylna zapewniająca komfort i ograniczenie odczuć bólowych)',
          'znieczulenie anestezjologiczne w obecności lekarza anestezjologa',
        ],
      },
      {
        tytul: 'Zabiegi diagnostyczne i terapeutyczne',
        punkty: [
          'usuwanie polipów (polipektomia)',
          'pobieranie wycinków do badań histopatologicznych',
          'tamowanie drobnych krwawień z przewodu pokarmowego',
          'ocena zmian zapalnych i nowotworowych',
        ],
      },
      {
        tytul: 'Wskazania do leczenia biologicznego',
        punkty: [
          'choroby zapalne jelit: choroba Leśniowskiego-Crohna, wrzodziejące zapalenie jelita grubego',
          'choroby reumatyczne: reumatoidalne zapalenie stawów, zesztywniające zapalenie stawów kręgosłupa, młodzieńcze idiopatyczne zapalenie stawów, łuszczycowe zapalenie stawów',
          'choroby dermatologiczne: łuszczyca, atopowe zapalenie skóry, pokrzywka idiopatyczna',
        ],
      },
      {
        tytul: 'Czym dysponuje pracownia',
        punkty: [
          'tor wizyjny Fujifilm w wysokiej rozdzielczości - łatwiej dostrzec zmiany małe i płaskie',
          'insuflator CO₂ zamiast powietrza - mniej bólu i wzdęć w trakcie badania i po nim',
          'diatermia EMED - polip można usunąć podczas tego samego badania',
          'sala wybudzeniowa z monitorowaniem czynności życiowych, około godziny po sedacji',
          'opis badania od razu po zakończeniu, wynik histopatologiczny w 3-4 tygodnie',
        ],
      },
    ],
    kafelkiNaglowek: 'Terapia biologiczna',
    kafelki: [
      {
        nazwa: 'Leczenie biologiczne',
        opis:
          'Terapia preparatami biologicznymi (Yuflyma, Remsima) w nieswoistych chorobach zapalnych jelit - ' +
          'chorobie Leśniowskiego-Crohna i wrzodziejącym zapaleniu jelita grubego. Podanie leku pod nadzorem zespołu medycznego.',
        link: '/badania-diagnostyczne/leczenie-biologiczne',
      },
    ],
    cenniki: [
      {
        naglowek: 'Konsultacje',
        weekend: false,
        pozycje: [
          { usluga: 'Konsultacja Gastroenterologiczna', cena: 'od 300 do 350 zł' },
          { usluga: 'Konsultacja Gastroenterologiczna w weekend', cena: 'od 400 do 450 zł' },
          {
            usluga: 'Leczenie biologiczne (Yuflyma, Remsima)',
            cena: 'ustalana indywidualnie po pierwszej wizycie',
          },
        ],
      },
      {
        naglowek: 'Gastroskopia',
        weekend: true,
        pozycje: [
          {
            usluga: 'Gastroskopia (z testem na Helicobacter pylori)',
            cena: '550zł',
            cenaWeekend: '600zł',
          },
          {
            usluga: 'Gastroskopia w znieczuleniu analgosedacji (z testem na Helicobacter pylori)',
            cena: '700zł',
            cenaWeekend: '1100zł',
          },
          {
            usluga: 'Gastroskopia w znieczuleniu ogólnym (z testem na Helicobacter pylori)',
            cena: '1000zł',
            cenaWeekend: 'n/d',
          },
        ],
      },
      {
        naglowek: 'Kolonoskopia',
        weekend: true,
        pozycje: [
          { usluga: 'Kolonoskopia', cena: '650zł', cenaWeekend: '700zł' },
          {
            usluga: 'Kolonoskopia w znieczuleniu analgosedacji',
            cena: '800zł',
            cenaWeekend: '1200zł',
          },
          { usluga: 'Kolonoskopia w znieczuleniu ogólnym', cena: '1100zł', cenaWeekend: 'n/d' },
          { usluga: 'Sigmoidoskopia', cena: '500zł', cenaWeekend: 'n/d' },
        ],
      },
      {
        naglowek: 'Kolonoskopia + Gastroskopia',
        weekend: true,
        pozycje: [
          { usluga: 'Kolonoskopia + Gastroskopia', cena: '1100zł' },
          {
            usluga: 'Kolonoskopia + Gastroskopia w znieczuleniu analgosedacji',
            cena: '1300zł',
            cenaWeekend: '2000zł',
          },
          { usluga: 'Kolonoskopia + Gastroskopia w znieczuleniu ogólnym', cena: '2000zł' },
        ],
      },
    ],
    lekarze: [
      'dr n. med. Hubert Zatorski',
      'lek. Michał Stasiak',
      'lek. Magdalena Barańska',
      'dr n. med. Milena Padysz',
      'dr n. med. Dariusz Krzyczmanik',
      'lek. Julia Banasik',
      'dr n. med. i n. o zdr. Danuta Domżał-Magrowska',
      'Dr n. med. Izabela Kubińska',
      'Dr n.med. Krzysztof Grzegorczyk',
      'Dr n. med. Rafał Drozda',
    ],
  },
  {
    slug: 'hepatologia',
    nazwa: 'Hepatologia',
    opis: [
      'Hepatologia zajmuje się chorobami wątroby, dróg żółciowych i trzustki. Do konsultacji hepatologicznej najczęściej kieruje wynik badań krwi: podwyższone próby wątrobowe (ALT, AST, GGTP, bilirubina) albo obraz stłuszczenia wątroby opisany w USG jamy brzusznej.',
      'Wątroba długo nie boli. Choroba potrafi rozwijać się latami bez wyraźnych objawów, a pierwszym sygnałem bywa przypadkowo wykonane badanie. Dlatego nieprawidłowego wyniku prób wątrobowych nie warto zostawiać bez wyjaśnienia - nawet gdy nic nie dolega.',
      'W AmiCare konsultacje hepatologiczne prowadzi dr n. med. Joanna Zboińska - specjalistka chorób zakaźnych i hepatolog, która sama wykonuje elastografię wątroby. Podczas wizyty analizuje dotychczasowe wyniki, przeprowadza szczegółowy wywiad i planuje dalszą diagnostykę lub leczenie.',
      'Diagnostykę wykonujemy na miejscu: badania krwi, USG jamy brzusznej oraz - jeśli obraz kliniczny tego wymaga - gastroskopię i kolonoskopię w naszej pracowni endoskopii.',
      'Podczas konsultacji wykonujemy elastografię wątroby aparatem Hepatus. Zdrowa wątroba jest miękka, zwłókniała twardnieje - a fala sprężysta przechodzi przez twardą tkankę szybciej. Aparat wysyła taką falę przez skórę i mierzy jej prędkość, przeliczając ją na sztywność wątroby w kilopaskalach. Wynik odpowiada stopniowi włóknienia w skali od F0 do F4, gdzie F4 oznacza marskość.',
      'Drugi pomiar dotyczy stłuszczenia. Tłuszcz w wątrobie tłumi falę ultradźwiękową, więc aparat liczy, ile z niej ubyło po drodze, i podaje stopień stłuszczenia od S0 do S3. Jedno badanie odpowiada więc na dwa pytania naraz: ile tłuszczu odłożyło się w wątrobie i jak daleko posunęło się włóknienie.',
      'Hepatus pokazuje przy tym obraz USG, więc lekarz widzi, w co celuje - omija naczynia, żebra i zmiany ogniskowe, które zafałszowałyby pomiar. Aparat pobiera dziesięć pomiarów pod rząd i odrzuca te wykonane w złym momencie oddechu lub przy zbyt mocnym nacisku głowicy. Wynik pochodzi z mediany tego, co zostało.',
      'Do niedawna taką odpowiedź dawała dopiero biopsja: igła, znieczulenie, kilka godzin obserwacji i ryzyko krwawienia. Elastografia zajmuje kilka minut, nie narusza skóry i można ją powtarzać co pół roku. W stłuszczeniowej chorobie wątroby, wirusowym zapaleniu typu B i C oraz w chorobach autoimmunologicznych zastąpiła biopsję w rutynowym monitorowaniu - igła zostaje dla przypadków, w których rozpoznanie pozostaje niejasne.',
      'Powtórzone badanie pokazuje kierunek. Spadek sztywności po roku leczenia oznacza, że włóknienie się cofa; wzrost - że terapię trzeba zmienić. Przy stłuszczeniu efekty diety i redukcji masy ciała widać w wyniku wcześniej niż w próbach wątrobowych.',
    ],
    listy: [
      {
        tytul: 'Zajmujemy się między innymi',
        punkty: [
          'stłuszczeniową chorobą wątroby (w tym niealkoholową)',
          'przewlekłymi wirusowymi zapaleniami wątroby typu B i C',
          'autoimmunologicznymi chorobami wątroby i dróg żółciowych',
          'polekowym i toksycznym uszkodzeniem wątroby',
          'włóknieniem i marskością wątroby oraz ich powikłaniami',
          'kamicą żółciową i chorobami dróg żółciowych',
          'przewlekłym zapaleniem trzustki',
        ],
      },
      {
        tytul: 'Kiedy zgłosić się do hepatologa',
        punkty: [
          'nieprawidłowe próby wątrobowe w badaniach krwi',
          'stłuszczenie lub inne zmiany wątroby opisane w USG',
          'przewlekłe zmęczenie, świąd skóry, zażółcenie skóry lub oczu',
          'ból w prawym podżebrzu, nudności, brak apetytu',
          'rozpoznana cukrzyca, otyłość lub zaburzenia lipidowe - to czynniki ryzyka stłuszczenia wątroby',
          'przewlekłe przyjmowanie leków obciążających wątrobę',
        ],
      },
      {
        tytul: 'Diagnostyka dostępna na miejscu',
        punkty: [
          'pobranie krwi i badania laboratoryjne',
          'USG jamy brzusznej',
          'elastografia wątroby aparatem Hepatus - włóknienie i stłuszczenie',
          'gastroskopia i kolonoskopia w pracowni endoskopii',
          'pobranie wycinków do badania histopatologicznego podczas endoskopii',
        ],
      },
      {
        tytul: 'Elastografia krok po kroku',
        punkty: [
          'przychodzisz na czczo - ostatni posiłek co najmniej 3 godziny przed badaniem',
          'kładziesz się na plecach, prawą rękę zakładasz za głowę, żeby rozsunąć żebra',
          'lekarz smaruje skórę żelem i przykłada głowicę między żebrami, po prawej stronie',
          'przy każdym pomiarze wstrzymujesz oddech na sekundę - pomiarów jest około dziesięciu',
          'całość zajmuje 5-10 minut, nie boli i nie wymaga znieczulenia',
          'wynik dostajesz od razu, razem z omówieniem przez lekarza',
        ],
      },
      {
        tytul: 'Kiedy elastografia ma sens',
        punkty: [
          'stłuszczenie wątroby opisane w USG - odpowiada, czy zdążyło już uszkodzić tkankę',
          'przewlekłe wirusowe zapalenie wątroby typu B lub C',
          'podwyższone próby wątrobowe utrzymujące się mimo leczenia',
          'kontrola po roku diety i redukcji masy ciała - czy zmiany się cofnęły',
          'cukrzyca typu 2 i otyłość, przy których wątroba włóknieje bez objawów',
          'długotrwałe przyjmowanie leków obciążających wątrobę',
        ],
      },
      {
        tytul: 'Kiedy wynik bywa niemiarodajny',
        punkty: [
          'wodobrzusze - płyn w jamie brzusznej rozprasza falę',
          'wąskie przestrzenie międzyżebrowe, przez które nie da się ustawić głowicy',
          'znaczna otyłość, przy której droga fali przez tkankę podskórną jest zbyt długa',
          'ostre zapalenie wątroby i zastój żylny w niewydolności serca - obrzęk zawyża sztywność',
          'niedawny posiłek, dlatego badanie robimy na czczo',
        ],
      },
    ],
    cenniki: [
      {
        naglowek: 'Konsultacje',
        weekend: false,
        pozycje: [
          { usluga: 'Konsultacja hepatologiczna', cena: '300 zł' },
          { usluga: 'Konsultacja hepatologiczna z elastografią wątroby', cena: '400 zł' },
        ],
      },
    ],
    lekarze: ['Dr n. med. Joanna Zboińska'],
  },
  {
    slug: 'chirurgia',
    nazwa: 'Chirurgia',
    opis: [
      'Konsultacje chirurgiczne i drobne zabiegi wykonywane ambulatoryjnie, bez pobytu w szpitalu.',
    ],
    listy: [
      {
        tytul: 'Zakres usług obejmuje',
        punkty: [
          'konsultacje chirurgiczne',
          'usuwanie szwów',
          'zmianę opatrunków',
          'usuwanie znamion skórnych',
          'kwalifikację do dalszego leczenia chirurgicznego',
          'kontrolę po zabiegach',
        ],
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Konsultacja chirurgiczna', cena: '350zł' },
          { usluga: 'Usunięcie szwów wraz z konsultacją', cena: 'od 450zł' },
          { usluga: 'Wizyta kontrolna', cena: '200zł' },
          { usluga: 'Nacięcie zakrzepu brzeżnego', cena: 'od 700zł' },
          { usluga: 'Zmiana opatrunku', cena: 'od 250zł' },
          { usluga: 'Usuwanie znamion skórnych', cena: '350-600zł (każdy kolejny 100zł)' },
        ],
      },
    ],
    lekarze: ['Dr n. med. Rafał Drozda'],
  },
  {
    slug: 'reumatologia',
    nazwa: 'Reumatologia',
    opis: [
      'Zajmujemy się diagnostyką oraz leczeniem chorób układu ruchu i schorzeń reumatycznych. Pomagamy pacjentom zmagającym się z bólem stawów, stanami zapalnymi oraz chorobami autoimmunologicznymi.',
      'Nowoczesna diagnostyka obrazowa pozwala na szybką i precyzyjną ocenę stanu zdrowia pacjenta.',
    ],
    listy: [
      {
        tytul: 'Zakres usług obejmuje',
        punkty: [
          'konsultacje reumatologiczne',
          'badania USG narządu ruchu (stawów, ścięgien, tkanek miękkich)',
          'diagnostykę zmian zapalnych i zwyrodnieniowych',
          'monitorowanie przebiegu leczenia',
        ],
      },
    ],
    kafelkiNaglowek: 'Terapia biologiczna',
    kafelki: [
      {
        nazwa: 'Leczenie biologiczne',
        opis:
          'Terapia preparatami biologicznymi (Yuflyma, Remsima) w reumatoidalnym i łuszczycowym zapaleniu stawów, ' +
          'zesztywniającym zapaleniu stawów kręgosłupa oraz młodzieńczym idiopatycznym zapaleniu stawów.',
        link: '/badania-diagnostyczne/leczenie-biologiczne',
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Konsultacja reumatologiczna', cena: '300zł' },
          { usluga: 'USG barku', cena: '200zł' },
          { usluga: 'USG ręki', cena: '200zł' },
          { usluga: 'USG stawu kolanowego', cena: '200zł' },
          { usluga: 'USG stawu skokowego', cena: '200zł' },
          { usluga: 'USG stawu łokciowego', cena: '200zł' },
          { usluga: 'USG stawów barkowych', cena: '300zł' },
          { usluga: 'USG stawów kolanowych', cena: '300zł' },
          { usluga: 'USG stawów skokowych', cena: '300zł' },
        ],
      },
    ],
    lekarze: ['Dr Joanna Kowalska-Majka', 'lek. Natalia Wilińska-Spałka'],
  },
  {
    slug: 'kardiologia',
    nazwa: 'Kardiologia',
    opis: [
      'Konsultacje kardiologiczne, profilaktyka i leczenie chorób serca oraz układu krążenia.',
      'Badania wykonujemy na miejscu: EKG spoczynkowe, EKG z opisem kardiologa i badanie Holtera.',
    ],
    listy: [
      {
        tytul: 'Zakres usług obejmuje',
        punkty: [
          'konsultacje kardiologiczne',
          'badania EKG (elektrokardiografia)',
          'badania ECHO serca (echokardiografia)',
          'ocenę ryzyka sercowo-naczyniowego',
          'diagnostykę zaburzeń rytmu serca i nadciśnienia',
        ],
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Konsultacja kardiologiczna', cena: '250zł' },
          { usluga: 'Konsultacja kardiologiczna + ECHO', cena: '350zł' },
          { usluga: 'USG serca (echo serca)', cena: '220zł' },
          { usluga: 'EKG spoczynkowe', cena: '40zł' },
          { usluga: 'EKG spoczynkowe z opisem kardiologa', cena: '90zł' },
        ],
      },
    ],
    lekarze: ['lek. Łukasz Spadliński', 'Dr n.med. Adam Rafał Poliwczak'],
  },
  {
    slug: 'medycyna-rodzinna',
    nazwa: 'Medycyna rodzinna',
    opis: [
      'Lekarz rodzinny prowadzi pacjenta od pierwszego objawu do rozpoznania: bada, zleca badania, interpretuje wyniki i kieruje do specjalisty tylko wtedy, gdy jest to potrzebne. To najkrótsza droga, gdy nie wiadomo, do kogo się zgłosić.',
      'Przyjmujemy dorosłych i dzieci. Wizyta obejmuje wywiad, badanie fizykalne i plan dalszego postępowania - z receptą, zwolnieniem lub skierowaniem na badania wykonywane u nas na miejscu.',
      'Konsultacje prowadzi lek. Kacper Mazur, lekarz w trakcie specjalizacji z medycyny rodzinnej, zajmujący się także medycyną podróży i leczeniem otyłości.',
    ],
    listy: [
      {
        tytul: 'Zakres usług obejmuje',
        punkty: [
          'konsultacje internistyczne i pediatryczne',
          'interpretację wyników badań laboratoryjnych i obrazowych',
          'prowadzenie chorób przewlekłych: nadciśnienia, cukrzycy, zaburzeń lipidowych',
          'infekcje ostre - diagnostykę i leczenie',
          'recepty, zwolnienia i skierowania na dalszą diagnostykę',
          'kwalifikację do szczepień i konsultacje przed wyjazdem zagranicznym',
          'leczenie otyłości i prowadzenie redukcji masy ciała',
        ],
      },
      {
        tytul: 'Kiedy umówić wizytę',
        punkty: [
          'objawy, przy których nie wiadomo, do jakiego specjalisty się zgłosić',
          'nieprawidłowy wynik badania krwi wymagający omówienia',
          'przewlekła choroba wymagająca kontroli i modyfikacji leczenia',
          'gorączka, kaszel, ból gardła i inne infekcje',
          'planowana podróż do kraju o odmiennych warunkach sanitarnych',
        ],
      },
    ],
    cenniki: [],
    lekarze: ['lek. Kacper Mazur'],
  },
  {
    slug: 'dermatologia',
    nazwa: 'Dermatologia',
    opis: [
      'Zajmujemy się diagnostyką i leczeniem chorób skóry, włosów i paznokci u dorosłych i dzieci. Podstawą wizyty jest oglądanie zmian w dermatoskopie - powiększenie pokazuje strukturę, której nie widać gołym okiem.',
      'Prowadzimy choroby przewlekłe wymagające długiego leczenia: łuszczycę, atopowe zapalenie skóry, trądzik. W tych schorzeniach efekt daje plan rozpisany na miesiące, a nie jednorazowa recepta - dlatego umawiamy wizyty kontrolne i korygujemy terapię na bieżąco.',
      'Konsultacje prowadzi lek. Klaudia Kubikowska-Mazur, członkini Polskiego Towarzystwa Dermatologicznego i European Academy of Dermatology and Venereology.',
    ],
    listy: [
      {
        tytul: 'Zakres usług obejmuje',
        punkty: [
          'konsultacje dermatologiczne dla dorosłych i dzieci',
          'dermatoskopową ocenę znamion',
          'leczenie łuszczycy, atopowego zapalenia skóry i trądziku',
          'diagnostykę i leczenie grzybic skóry i paznokci',
          'choroby włosów i skóry owłosionej głowy - łysienie, łupież',
          'zmiany skórne o podłożu alergicznym, w tym pokrzywkę',
        ],
      },
      {
        tytul: 'Kiedy zgłosić się do dermatologa',
        punkty: [
          'znamię, które zmienia kształt, kolor lub wielkość',
          'wysypka, świąd lub zmiany skórne utrzymujące się mimo leczenia',
          'nawracający trądzik u nastolatka lub osoby dorosłej',
          'zmiany na paznokciach: przebarwienia, kruszenie, pogrubienie płytki',
          'wypadanie włosów lub przerzedzenie owłosienia głowy',
        ],
      },
    ],
    cenniki: [],
    lekarze: ['lek. Klaudia Kubikowska-Mazur'],
  },
  {
    slug: 'psychologia',
    nazwa: 'Psychologia',
    opis: [
      'Prowadzimy konsultacje, terapię i diagnozę psychologiczną dla dzieci, młodzieży i dorosłych.',
      'Nasz zespół tworzą wykwalifikowani psycholodzy, terapeuci i mediatorzy, którzy łączą wieloletnie doświadczenie z empatycznym podejściem do każdego pacjenta. Pracujemy z osobami w różnym wieku i w różnych sytuacjach życiowych, zapewniając fachową pomoc opartą na rzetelnej wiedzy i szacunku.',
      'Formę terapii dobieramy po rozpoznaniu sytuacji pacjenta - do jego możliwości, celów i tempa pracy.',
      'Tworzymy atmosferę pełną zrozumienia, życzliwości i zaufania. Nasze gabinety to przestrzeń, w której możesz mówić swobodnie, bez oceniania i obaw.',
      'Wspieramy również pacjentów żyjących z chorobą przewlekłą - w tym z nieswoistymi chorobami zapalnymi jelit i innymi schorzeniami przewodu pokarmowego - oraz osoby doświadczające lęku i przewlekłego stresu.',
      'Pierwsza wizyta trwa 50 minut i służy rozpoznaniu problemu oraz ustaleniu dalszych kroków.',
    ],
    listy: [
      {
        tytul: 'Oferta',
        punkty: [
          'Kompleksowa oferta psychologiczna - diagnoza psychologiczna, terapia i specjalistyczne wsparcie dostosowane do indywidualnych potrzeb',
          'Diagnoza psychologiczna - korzystamy z nowoczesnych metod, takich jak test inteligencji Stanford-Binet',
          'TUS - Trening Umiejętności Społecznych, skuteczna metoda wspierająca dzieci i młodzież w budowaniu relacji, asertywności i kontroli emocji',
          'Wsparcie psychologiczne w chorobie przewlekłej - praca z pacjentami gastroenterologicznymi (m.in. choroba Leśniowskiego-Crohna, wrzodziejące zapalenie jelita grubego) na każdym etapie: diagnoza, zaostrzenia, hospitalizacje',
          'Praca z lękiem i stresem - rozumienie własnych reakcji, regulacja napięcia, techniki samoregulacji (RTZ, TSR, coaching)',
        ],
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Konsultacje (50 minut) - pierwsza wizyta', cena: '220 zł' },
          { usluga: 'Konsultacje (50 minut) - kolejna wizyta', cena: '200 zł' },
          { usluga: 'Terapia psychologiczna (50 minut) - pierwsza wizyta', cena: '220 zł' },
          { usluga: 'Terapia psychologiczna (50 minut) - kolejna wizyta', cena: '200 zł' },
          { usluga: 'Mediacje (60 minut) - pierwsza wizyta', cena: '450 zł' },
          { usluga: 'Mediacje (60 minut) - kolejna wizyta', cena: '400 zł' },
          { usluga: 'Zaświadczenie psychologa', cena: '160 zł' },
          { usluga: 'Opinia psychologiczna', cena: '160 zł' },
          { usluga: 'Konsultacja diagnostyczna', cena: '280 zł' },
          { usluga: 'Skala Inteligencji Stanford-Binet 5 (SB5)', cena: '300 zł' },
          {
            usluga: 'Diagnoza spektrum autyzmu (5 wizyt) bez ADOS + wizyta u lekarza zgodnie z cennikiem',
            cena: 'od 2100 zł',
          },
          {
            usluga: 'Diagnoza spektrum autyzmu (5 wizyt) z ADOS + wizyta u lekarza zgodnie z cennikiem',
            cena: 'od 3000 zł',
          },
          {
            usluga: 'Test ADOS - raport z badania, wywiad 50 minut + test (2x50 minut)',
            cena: 'od 1200 zł',
          },
          { usluga: 'MMPI-2 - pierwsza wizyta wywiad, druga i trzecia wizyta test', cena: '1100-1400 zł' },
        ],
      },
    ],
    lekarze: ['Dominika Buczyńska', 'Paulina Wesołek'],
  },
  {
    slug: 'dietetyka',
    nazwa: 'Dietetyka',
    opis: [
      'Oferujemy profesjonalne wsparcie dietetyczne, oparte na indywidualnym podejściu do potrzeb pacjenta. Pomagamy w poprawie nawyków żywieniowych, redukcji masy ciała, budowaniu zdrowej sylwetki oraz wspieraniu leczenia dietą w różnych jednostkach chorobowych.',
      'Każdy plan żywieniowy opracowywany jest w oparciu o szczegółowy wywiad, uwzględniający tryb życia, aktywność fizyczną, wyniki badań oraz ewentualne choroby współistniejące.',
      'Pomagamy osiągnąć trwałe efekty w zdrowy i bezpieczny sposób.',
    ],
    listy: [
      {
        tytul: 'Zakres usług obejmuje',
        punkty: [
          'konsultacje dietetyczne',
          'wizyty kontrolne monitorujące postępy',
          'analizę składu ciała (m.in. poziom tkanki tłuszczowej, masy mięśniowej i nawodnienia)',
          'indywidualne jadłospisy dostosowane do stylu życia, preferencji oraz stanu zdrowia',
          'plany żywieniowe na 7, 14, 21 oraz 30 dni',
        ],
      },
      {
        tytul: 'Dlaczego warto skorzystać z naszej opieki dietetycznej',
        punkty: [
          'jadłospisy dopasowane do codziennego trybu życia',
          'zalecenia, które da się utrzymać dłużej niż miesiąc',
          'pomiar masy ciała na certyfikowanej wadze medycznej przy kolejnych wizytach',
        ],
      },
    ],
    cenniki: [],
    lekarze: ['mgr Paulina Kruk', 'Oliwia Ścigalska'],
  },
  {
    slug: 'proktologia',
    nazwa: 'Proktologia',
    opis: [
      'Proktologia to dziedzina medycyny zajmująca się diagnostyką, leczeniem oraz profilaktyką chorób końcowego odcinka przewodu pokarmowego - odbytnicy, kanału odbytu i okolic odbytu. Choć schorzenia proktologiczne często należą do tematów krępujących dla pacjentów, ich wczesne rozpoznanie i odpowiednie leczenie pozwalają skutecznie wyeliminować dolegliwości oraz zapobiec poważniejszym powikłaniom.',
      'Rozpoznajemy i leczymy hemoroidy, szczeliny odbytu, przetoki, ropnie okołoodbytnicze, polipy i inne choroby końcowego odcinka jelita grubego.',
      'Do objawów, które powinny skłonić do konsultacji z proktologiem, należą między innymi: ból podczas wypróżniania, krwawienie z odbytu, świąd, pieczenie, uczucie dyskomfortu lub niepełnego wypróżnienia, a także przewlekłe zaparcia lub biegunki. Wiele schorzeń proktologicznych rozwija się stopniowo, dlatego nie warto odkładać wizyty u specjalisty.',
      'Pacjentami poradni proktologicznej AmiCare opiekuje się dr n. med. Rafał Drozda - specjalista chirurgii ogólnej i onkologicznej, gastroenterolog oraz proktolog, od lat zajmujący się diagnostyką i leczeniem chorób przewodu pokarmowego oraz schorzeń proktologicznych.',
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [{ usluga: 'Konsultacja proktologiczna', cena: '350zł' }],
      },
    ],
    lekarze: ['Dr n. med. Rafał Drozda'],
  },
];
