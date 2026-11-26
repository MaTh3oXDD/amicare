import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'o-nas',
    loadComponent: () => import('./pages/o-nas/o-nas').then((m) => m.ONas),
  },
  {
    path: 'o-nas/zespol',
    loadComponent: () => import('./pages/zespol/zespol').then((m) => m.Zespol),
  },
  {
    path: 'o-nas/zespol/:slug',
    loadComponent: () =>
      import('./pages/zespol/zespol-detail/zespol-detail').then((m) => m.ZespolDetail),
  },
  {
    path: 'o-nas/wspolpracujemy',
    loadComponent: () =>
      import('./pages/wspolpracujemy/wspolpracujemy').then((m) => m.Wspolpracujemy),
  },
  {
    path: 'placowki',
    loadComponent: () => import('./pages/placowki/placowki').then((m) => m.Placowki),
  },
  {
    path: 'placowki/:slug',
    loadComponent: () =>
      import('./pages/placowki/placowka-detail/placowka-detail').then((m) => m.PlacowkaDetail),
  },
  {
    path: 'badania-kliniczne',
    loadComponent: () =>
      import('./pages/badania-kliniczne/badania-kliniczne').then((m) => m.BadaniaKliniczne),
  },
  {
    path: 'badania-kliniczne/:slug',
    loadComponent: () =>
      import('./pages/badania-kliniczne/badanie-kliniczne-detail/badanie-kliniczne-detail').then(
        (m) => m.BadanieKliniczneDetail,
      ),
  },
  {
    path: 'konsultacje-specjalistyczne',
    loadComponent: () => import('./pages/konsultacje/konsultacje').then((m) => m.Konsultacje),
  },
  {
    path: 'konsultacje-specjalistyczne/:slug',
    loadComponent: () => import('./pages/specjalizacja/specjalizacja').then((m) => m.Specjalizacja),
  },
  {
    path: 'pracownia-endoskopii',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/pracownia-endoskopii').then(
        (m) => m.PracowniaEndoskopii,
      ),
  },
  {
    path: 'pracownia-endoskopii/gastroskopia',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/gastroskopia/gastroskopia').then((m) => m.Gastroskopia),
  },
  {
    path: 'pracownia-endoskopii/gastroskopia-z-analgosedacja',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/gastroskopia-z-analgosedacja/gastroskopia-z-analgosedacja').then(
        (m) => m.GastroskopiaZAnalgosedacja,
      ),
  },
  {
    path: 'pracownia-endoskopii/gastroskopia-znieczulenie-ogolne',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/gastroskopia-znieczulenie-ogolne/gastroskopia-znieczulenie-ogolne').then(
        (m) => m.GastroskopiaZnieczulenieOgolne,
      ),
  },
  {
    path: 'pracownia-endoskopii/kolonoskopia',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/kolonoskopia/kolonoskopia').then((m) => m.Kolonoskopia),
  },
  {
    path: 'pracownia-endoskopii/kolonoskopia-w-analgosedacji',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/kolonoskopia-w-analgosedacji/kolonoskopia-w-analgosedacji').then(
        (m) => m.KolonoskopiaWAnalgosedacji,
      ),
  },
  {
    path: 'pracownia-endoskopii/kolonoskopia-znieczulenie-ogolne',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/kolonoskopia-znieczulenie-ogolne/kolonoskopia-znieczulenie-ogolne').then(
        (m) => m.KolonoskopiaZnieczulenieOgolne,
      ),
  },
  {
    path: 'badania-diagnostyczne',
    loadComponent: () =>
      import('./pages/badania-diagnostyczne/badania-diagnostyczne').then(
        (m) => m.BadaniaDiagnostyczne,
      ),
  },
  {
    path: 'badania-diagnostyczne/:slug',
    loadComponent: () =>
      import('./pages/badania-diagnostyczne/badanie-detail/badanie-detail').then(
        (m) => m.BadanieDetail,
      ),
  },
  {
    path: 'cennik',
    loadComponent: () => import('./pages/cennik/cennik').then((m) => m.Cennik),
  },
  {
    path: 'wspolpraca',
    loadComponent: () => import('./pages/wspolpraca/wspolpraca').then((m) => m.Wspolpraca),
  },
  {
    path: 'kontakt',
    loadComponent: () => import('./pages/kontakt/kontakt').then((m) => m.Kontakt),
  },
  {
    path: 'polityka-prywatnosci',
    loadComponent: () =>
      import('./pages/polityka-prywatnosci/polityka-prywatnosci').then(
        (m) => m.PolitykaPrywatnosci,
      ),
  },
  {
    path: 'regulamin-platnosci',
    loadComponent: () =>
      import('./pages/regulamin-platnosci/regulamin-platnosci').then((m) => m.RegulaminPlatnosci),
  },
  /* Wersja angielska 1:1. Nowa strona = trasa tutaj + para w PARY_ADRESOW (i18n/lang.ts). */
  {
    path: 'en',
    loadComponent: () => import('./pages/home/home.en').then((m) => m.HomeEn),
  },
  {
    path: 'en/about-us',
    loadComponent: () => import('./pages/o-nas/o-nas.en').then((m) => m.ONasEn),
  },
  {
    path: 'en/about-us/team',
    loadComponent: () => import('./pages/zespol/zespol.en').then((m) => m.ZespolEn),
  },
  {
    path: 'en/about-us/team/:slug',
    loadComponent: () =>
      import('./pages/zespol/zespol-detail/zespol-detail.en').then((m) => m.ZespolDetailEn),
  },
  {
    path: 'en/about-us/partners',
    loadComponent: () =>
      import('./pages/wspolpracujemy/wspolpracujemy.en').then((m) => m.WspolpracujemyEn),
  },
  {
    path: 'en/locations',
    loadComponent: () => import('./pages/placowki/placowki.en').then((m) => m.PlacowkiEn),
  },
  {
    path: 'en/locations/:slug',
    loadComponent: () =>
      import('./pages/placowki/placowka-detail/placowka-detail.en').then((m) => m.PlacowkaDetailEn),
  },
  {
    path: 'en/clinical-trials',
    loadComponent: () =>
      import('./pages/badania-kliniczne/badania-kliniczne.en').then((m) => m.BadaniaKliniczneEn),
  },
  {
    path: 'en/clinical-trials/:slug',
    loadComponent: () =>
      import('./pages/badania-kliniczne/badanie-kliniczne-detail/badanie-kliniczne-detail.en').then(
        (m) => m.BadanieKliniczneDetailEn,
      ),
  },
  {
    path: 'en/specialist-consultations',
    loadComponent: () => import('./pages/konsultacje/konsultacje.en').then((m) => m.KonsultacjeEn),
  },
  {
    path: 'en/specialist-consultations/:slug',
    loadComponent: () =>
      import('./pages/specjalizacja/specjalizacja.en').then((m) => m.SpecjalizacjaEn),
  },
  {
    path: 'en/endoscopy',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/pracownia-endoskopii.en').then(
        (m) => m.PracowniaEndoskopiiEn,
      ),
  },
  {
    path: 'en/endoscopy/gastroscopy',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/gastroskopia/gastroskopia.en').then(
        (m) => m.GastroskopiaEn,
      ),
  },
  {
    path: 'en/endoscopy/gastroscopy-with-sedation',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/gastroskopia-z-analgosedacja/gastroskopia-z-analgosedacja.en').then(
        (m) => m.GastroskopiaZAnalgosedacjaEn,
      ),
  },
  {
    path: 'en/endoscopy/gastroscopy-under-general-anaesthesia',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/gastroskopia-znieczulenie-ogolne/gastroskopia-znieczulenie-ogolne.en').then(
        (m) => m.GastroskopiaZnieczulenieOgolneEn,
      ),
  },
  {
    path: 'en/endoscopy/colonoscopy',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/kolonoskopia/kolonoskopia.en').then(
        (m) => m.KolonoskopiaEn,
      ),
  },
  {
    path: 'en/endoscopy/colonoscopy-with-sedation',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/kolonoskopia-w-analgosedacji/kolonoskopia-w-analgosedacji.en').then(
        (m) => m.KolonoskopiaWAnalgosedacjiEn,
      ),
  },
  {
    path: 'en/endoscopy/colonoscopy-under-general-anaesthesia',
    loadComponent: () =>
      import('./pages/pracownia-endoskopii/kolonoskopia-znieczulenie-ogolne/kolonoskopia-znieczulenie-ogolne.en').then(
        (m) => m.KolonoskopiaZnieczulenieOgolneEn,
      ),
  },
  {
    path: 'en/diagnostic-tests',
    loadComponent: () =>
      import('./pages/badania-diagnostyczne/badania-diagnostyczne.en').then(
        (m) => m.BadaniaDiagnostyczneEn,
      ),
  },
  {
    path: 'en/diagnostic-tests/:slug',
    loadComponent: () =>
      import('./pages/badania-diagnostyczne/badanie-detail/badanie-detail.en').then(
        (m) => m.BadanieDetailEn,
      ),
  },
  {
    path: 'en/prices',
    loadComponent: () => import('./pages/cennik/cennik.en').then((m) => m.CennikEn),
  },
  {
    path: 'en/work-with-us',
    loadComponent: () => import('./pages/wspolpraca/wspolpraca.en').then((m) => m.WspolpracaEn),
  },
  {
    path: 'en/contact',
    loadComponent: () => import('./pages/kontakt/kontakt.en').then((m) => m.KontaktEn),
  },
  {
    path: 'en/privacy-policy',
    loadComponent: () =>
      import('./pages/polityka-prywatnosci/polityka-prywatnosci.en').then(
        (m) => m.PolitykaPrywatnosciEn,
      ),
  },
  {
    path: 'en/online-payment-terms',
    loadComponent: () =>
      import('./pages/regulamin-platnosci/regulamin-platnosci.en').then(
        (m) => m.RegulaminPlatnosciEn,
      ),
  },
  {
    path: 'en/not-found',
    loadComponent: () =>
      import('./pages/nie-znaleziono/nie-znaleziono.en').then((m) => m.NieZnalezionoEn),
  },
  {
    path: 'nie-znaleziono',
    loadComponent: () =>
      import('./pages/nie-znaleziono/nie-znaleziono').then((m) => m.NieZnaleziono),
  },
  {
    path: 'en/**',
    loadComponent: () =>
      import('./pages/nie-znaleziono/nie-znaleziono.en').then((m) => m.NieZnalezionoEn),
  },
  /* Bez przekierowania na stronę główną: stary, nieistniejący adres musi
     wyglądać jak błąd, a nie jak poprawna strona z kodem 200. */
  {
    path: '**',
    loadComponent: () =>
      import('./pages/nie-znaleziono/nie-znaleziono').then((m) => m.NieZnaleziono),
  },
];
