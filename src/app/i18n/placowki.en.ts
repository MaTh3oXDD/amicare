import { PLACOWKI, Placowka } from '../models/placowka';
import { lokalizuj } from './lang';

/* Angielskie teksty placówek. Adres, telefon, mail i współrzędne zostają
   z wersji polskiej - NAP musi być identyczny w obu językach. Pole `typ`
   też zostaje polskie, bo służy do logiki; na ekran idzie TYP_EN. */
export const TYP_EN: Record<Placowka['typ'], string> = {
  'Centrum Medyczne': 'Medical Centre',
  'Ośrodek Badań Klinicznych': 'Clinical Research Site',
};

type TekstyEn = Partial<Omit<Placowka, 'zakres'>> & { zakresNazwy: string[] };

const TEKSTY_EN: Record<string, TekstyEn> = {
  'lodz-romanowska': {
    nazwa: 'AmiCare Medical Centre',
    godziny: 'Mon-Fri: 8:00-20:00',
    uwaga: '(Please call us before your visit)',
    opis: 'Our main site: an endoscopy unit with a Fujifilm video system, a recovery room and diathermy, plus specialist consulting rooms and a clinical research site. Open until 8 pm.',
    zakresNazwy: [
      'Colonoscopy',
      'Gastroscopy',
      'Gastroenterologist',
      'Hepatologist',
      'Rheumatologist',
      'Psychologist',
      'Dietitian',
      'Diagnostic tests',
      'Clinical trials - Łódź',
    ],
    wyposazenie: [
      {
        nazwa: 'Fujifilm video system',
        opis: 'Modern Fujifilm endoscopy equipment with a high-resolution image during gastroscopy and colonoscopy.',
      },
      {
        nazwa: 'EMED diathermy',
        opis: 'High-frequency current for removing polyps, stopping minor bleeding and selected procedures during the examination.',
      },
      {
        nazwa: 'CO₂ insufflator',
        opis: 'Carbon dioxide instead of air. The body absorbs it faster, so there is less bloating and discomfort after the examination.',
      },
      {
        nazwa: 'Recovery room',
        opis: 'Every bed has equipment for monitoring vital signs. After sedation, staff look after the patient for about an hour.',
      },
    ],
  },
  'lodz-zgierska': {
    nazwa: 'AmiCare Medical Centre',
    godziny: 'Mon-Fri: 8:00-16:00',
    opis: 'Outpatient clinic with a gastroenterologist, hepatologist, cardiologist, rheumatologist, internist, psychologist and dietitian. Endoscopy takes place at Romanowska Street.',
    zakresNazwy: [
      'Gastroenterologist',
      'Rheumatologist',
      'Cardiologist',
      'Dietitian',
      'Psychologist',
      'Internist',
      'Hepatologist',
      'Diagnostic tests',
      'Clinical trials - Łódź',
    ],
  },
  'jelenia-gora': {
    nazwa: 'AmiCare Clinical Research Site',
    uwaga: 'Contact regarding clinical trials',
    opis: 'Clinical research site running gastroenterology trials in ulcerative colitis and Crohn’s disease. To ask about taking part, call +48 786 086 331.',
    zakresNazwy: ['Clinical trials - Jelenia Góra'],
  },
};

/* Zakres usług: nazwy po angielsku, linki z wersji polskiej przełożone na adresy /en. */
export const PLACOWKI_EN: Placowka[] = PLACOWKI.map((p) => {
  const { zakresNazwy, ...teksty } = TEKSTY_EN[p.slug];
  return {
    ...p,
    ...teksty,
    zakres: p.zakres.map((z, i) => ({
      nazwa: zakresNazwy[i] ?? z.nazwa,
      link: lokalizuj(z.link, 'en'),
    })),
  };
});
