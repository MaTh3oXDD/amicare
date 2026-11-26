const DOMENA = 'https://amicare.pl';

/**
 * JSON-LD dla pojedynczego badania endoskopowego.
 * `bodyLocation` i `preparation` to pola, które Google czyta przy zapytaniach
 * typu „jak przygotować się do kolonoskopii".
 */
export function schematZabiegu(opts: {
  nazwa: string;
  opis: string;
  sciezka: string;
  czescCiala: string;
  przygotowanie?: string;
  /** Cena w złotych, bez waluty - np. 650. Pomijana, gdy zabieg nie ma stałej ceny. */
  cena?: number;
  /** Wersja angielska strony - opis wykonania, adres cennika i placówki po angielsku. */
  en?: boolean;
}): object {
  const en = !!opts.en;
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    name: opts.nazwa,
    description: opts.opis,
    url: `${DOMENA}${opts.sciezka}`,
    procedureType: {
      '@type': 'MedicalProcedureType',
      name: 'Diagnostic procedure',
    },
    bodyLocation: opts.czescCiala,
    ...(opts.przygotowanie ? { preparation: opts.przygotowanie } : {}),
    howPerformed: en
      ? 'The test is performed by an endoscopist at the AmiCare Endoscopy Unit, Romanowska 55N, Łódź, Poland.'
      : 'Badanie wykonuje lekarz endoskopista w Pracowni Endoskopii AmiCare przy ul. Romanowskiej 55N w Łodzi.',
    availableService: {
      '@type': 'MedicalTest',
      name: opts.nazwa,
      ...(opts.cena
        ? {
            offers: {
              '@type': 'Offer',
              price: opts.cena,
              priceCurrency: 'PLN',
              availability: 'https://schema.org/InStock',
              url: `${DOMENA}${en ? '/en/prices' : '/cennik'}`,
            },
          }
        : {}),
    },
    provider: {
      '@type': 'MedicalClinic',
      name: en ? 'AmiCare Medical Centre' : 'AmiCare Centrum Medyczne',
      url: `${DOMENA}${en ? '/en/locations' : '/placowki'}/lodz-romanowska`,
      telephone: '+48422890250',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'ul. Romanowska 55N',
        postalCode: '91-174',
        addressLocality: 'Łódź',
        addressCountry: 'PL',
      },
    },
  };
}
