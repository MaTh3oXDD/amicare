import { GRUPY_PARTNEROW, GrupaPartnerow } from '../pages/wspolpracujemy/models/partnerzy';

/* Teksty partnerów po angielsku. Nazwy, logotypy i adresy zostają z PL;
   kolejność grup i partnerów jak w GRUPY_PARTNEROW. */
const TEKSTY_EN: { tytul: string; lead: string; opisy: string[] }[] = [
  {
    tytul: 'Insurers and medical providers',
    lead: 'We provide specialist consultations, diagnostic tests and endoscopic procedures under the policies and subscription plans of the companies below. Cover depends on your package - confirm it with your insurer or our reception desk before the visit.',
    opisy: [
      'Individual and group health insurance.',
      'Generali health policies for individuals and companies.',
      'Medical subscription plans with a nationwide network of partner clinics.',
      'Medical packages for employees and individual clients.',
      'Private medical care through subscription plans and insurance.',
      'Medical subscription plans and packages for companies and individuals.',
      'PZU health insurance and subscription plans.',
      'Medical care packages provided by network partners.',
      'Telemedicine and coordinated care with access to in-person clinics.',
    ],
  },
  {
    tytul: 'Care, transport and patient support in Łódź',
    lead: 'We share patient care with organisations in Łódź: specialist consultations and diagnostics on our side; daily care, transport and patient support on theirs.',
    opisy: [
      'Senior apartments and care in the Romanów district of Łódź - a few minutes from our clinic at Romanowska 55N. We provide residents with specialist consultations and on-site diagnostics.',
      'Medical and patient transport 24/7 in Łódź, plus senior care. They bring patients to endoscopy and procedures that require anaesthesia.',
      'Formerly the Łódź Zapaleńcy Association. It is made up of patients with inflammatory bowel disease, their families and volunteers. It organises meetings, workshops and community campaigns - supporting patients, educating about the disease and speaking openly about what is usually only whispered.',
    ],
  },
];

export const GRUPY_PARTNEROW_EN: GrupaPartnerow[] = GRUPY_PARTNEROW.map((g, i) => ({
  ...g,
  tytul: TEKSTY_EN[i].tytul,
  lead: TEKSTY_EN[i].lead,
  partnerzy: g.partnerzy.map((p, j) => ({ ...p, opis: TEKSTY_EN[i].opisy[j] ?? p.opis })),
}));
