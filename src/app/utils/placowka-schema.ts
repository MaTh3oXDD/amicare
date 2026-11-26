import { Placowka } from '../models/placowka';
import { SOCIAL_SAME_AS } from '../config/social';

const DOMENA = 'https://amicare.pl';

/** "Ul. Romanowska 55N, 91-174 Łódź" -> "91-174" */
function kodPocztowy(adres: string): string | undefined {
  return adres.match(/\d{2}-\d{3}/)?.[0];
}

/* Google czyta godziny z openingHoursSpecification, samo openingHours to format zapasowy. */
function openingHoursSpecification(godziny: string): object | undefined {
  const match = godziny.match(/(\d{1,2})\.(\d{2})-(\d{1,2})\.(\d{2})/);
  if (!match) return undefined;
  const [, h1, m1, h2, m2] = match;
  return {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: `${h1.padStart(2, '0')}:${m1}`,
    closes: `${h2.padStart(2, '0')}:${m2}`,
  };
}

function toOpeningHours(godziny: string): string {
  const match = godziny.match(/(\d{1,2})\.(\d{2})-(\d{1,2})\.(\d{2})/);
  if (!match) return godziny;
  const [, h1, m1, h2, m2] = match;
  return `Mo-Fr ${h1.padStart(2, '0')}:${m1}-${h2.padStart(2, '0')}:${m2}`;
}

/**
 * MedicalClinic dla jednej placówki. Ten sam obiekt idzie na `/placowki/:slug`,
 * `/placowki` i `/kontakt` - trzy adresy z tym samym NAP, więc dane muszą być
 * generowane z jednego źródła, inaczej Google dostaje sprzeczny NAP.
 */
export function medicalClinicSchema(p: Placowka): object {
  /* Obie łódzkie placówki mają tę samą nazwę i miasto - bez ulicy Google
     dostaje dwa obiekty nie do odróżnienia i może je scalić w jedną wizytówkę. */
  const ulica = p.adres?.split(',')[0];
  return {
    '@type': 'MedicalClinic',
    '@id': `${DOMENA}/placowki/${p.slug}`,
    name: ulica ? `${p.nazwa} - ${p.miasto}, ${ulica}` : `${p.nazwa} - ${p.miasto}`,
    url: `${DOMENA}/placowki/${p.slug}`,
    ...(p.zdjecie ? { image: `${DOMENA}/${p.zdjecie}` } : {}),
    telephone: p.telefon,
    email: p.email,
    priceRange: '$$',
    areaServed: { '@type': 'City', name: p.miasto },
    ...(p.geo
      ? {
          geo: { '@type': 'GeoCoordinates', latitude: p.geo.lat, longitude: p.geo.lon },
          hasMap: `https://www.google.com/maps/search/?api=1&query=${p.geo.lat},${p.geo.lon}`,
        }
      : {}),
    sameAs: SOCIAL_SAME_AS,
    parentOrganization: {
      '@type': 'MedicalOrganization',
      name: 'AmiCare Centrum Medyczne',
      url: `${DOMENA}/`,
    },
    address: {
      '@type': 'PostalAddress',
      ...(p.adres ? { streetAddress: p.adres.split(',')[0] } : {}),
      ...(p.adres ? { postalCode: kodPocztowy(p.adres) } : {}),
      addressLocality: p.miasto,
      addressCountry: 'PL',
    },
    ...(p.godziny
      ? {
          openingHours: toOpeningHours(p.godziny),
          openingHoursSpecification: openingHoursSpecification(p.godziny),
        }
      : {}),
  };
}

/** Lista placówek jako ItemList - dla stron zbiorczych (`/placowki`, `/kontakt`). */
export function listaPlacowekSchema(placowki: readonly Placowka[], nazwa: string): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: nazwa,
    itemListElement: placowki.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: medicalClinicSchema(p),
    })),
  };
}
