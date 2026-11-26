import { BADANIA, Study } from '../pages/badania-kliniczne/models/study';

/* Teksty badań klinicznych po angielsku, w kolejności BADANIA. Miasto, slug
   i obraz zostają z wersji polskiej (miasto służy do filtrowania). */
const TEKSTY_EN: Partial<Study>[] = [
  { jednostka: 'Crohn’s disease', dziedzina: 'Gastroenterology' },
  { jednostka: 'Ulcerative colitis', dziedzina: 'Gastroenterology' },
  { jednostka: 'Gastroparesis', dziedzina: 'Gastroenterology' },
  { jednostka: 'Liver trials - fatty liver disease', dziedzina: 'Gastroenterology' },
  {
    jednostka: 'Type 2 diabetes',
    dziedzina: 'Diabetology',
    lead: 'A trial for people with type 2 diabetes whose current oral treatment does not control their blood sugar well enough.',
    kryteria: [
      'aged 45 or over',
      'diagnosed type 2 diabetes',
      'taking 1 to 3 oral diabetes medicines',
      'BMI of at least 25 kg/m²',
      'increased risk of heart and vascular disease - e.g. a previous heart attack or stroke, coronary artery disease, chronic kidney disease or peripheral artery disease',
    ],
    korzysci: [
      'medical consultations',
      'dietitian consultations and advice',
      'laboratory tests and health monitoring',
    ],
  },
  {
    jednostka: 'Cow’s milk protein allergy in infants',
    dziedzina: 'Paediatrics',
    lead: 'A trial of a specialised formula for infants with cow’s milk protein allergy (CMPA).',
    kryteria: [
      'child aged 29 days to 5 months',
      'suspected cow’s milk protein allergy confirmed by a doctor',
      'the child is not breastfed and needs formula',
    ],
    korzysci: [
      'regular care and medical consultations',
      'trial-related tests and medical procedures at no extra cost',
      'the trial formula for the whole time your child takes part - up to about 12 months',
      'constant contact with the research team and monitoring of your child’s health',
    ],
    przebieg: 'About 12 months: 7-8 visits at the site and 9 phone contacts.',
  },
  { jednostka: 'Prurigo nodularis', dziedzina: 'Dermatology' },
  { jednostka: 'Hidradenitis suppurativa', dziedzina: 'Dermatology' },
  { jednostka: 'Crohn’s disease', dziedzina: 'Gastroenterology' },
  { jednostka: 'Ulcerative colitis', dziedzina: 'Gastroenterology' },
];

export const BADANIA_EN: Study[] = BADANIA.map((b, i) => ({ ...b, ...TEKSTY_EN[i] }));
