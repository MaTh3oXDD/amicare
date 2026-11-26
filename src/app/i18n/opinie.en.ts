import { OPINIE, KategoriaOpinii, Opinia } from '../models/opinie';

/* Tłumaczenia opinii z polskiego. Karta po angielsku mówi wprost, że cytat
   jest przetłumaczony - podawanie przekładu jako dosłownej recenzji byłoby
   nieuczciwe. Klucz: autor (unikalny w OPINIE). */
const TEKSTY_EN: Record<string, string> = {
  Agata:
    'Professional and on time. I had the test under anaesthesia, and both Dr Banasik and the rest of the medical team made a very good impression on me.',
  'X Xyz':
    'It was my first colonoscopy ever, and without sedation too, yet both ladies made me feel exceptionally comfortable even though the procedure itself is unpleasant by nature.',
  'Anita Jędrychowicz':
    'Everyone knows endoscopy is not the most pleasant thing, but the care you receive from the moment you walk in makes a huge difference.',
  'Emilia Nowosielska':
    'Dr Julia Banasik explained beautifully what the test involves and how it goes. A very gentle and kind person, which matters a lot on a first visit.',
  'Iwona Rogulska': 'My first gastroscopy. Complete professionalism. Highly recommended.',
  'Krystian Rakowiecki':
    'For the first time I was treated not as just another patient but as a person who is suffering and looking for help.',
  'Kamila Janio':
    'The staff are polite, helpful and explain everything carefully, so you feel looked after and calmer.',
  'Nina Zielinska':
    'The appointment started on time and everything was explained in detail. Every question got a thorough answer.',
  'Mariola Płachta': 'The doctor stands out for her professionalism, thoroughness and kindness.',
  Tadeusz:
    'The doctors there are extremely kind and empathetic, and fully committed to their patients.',
  'Elena Niedzwiecka':
    'You feel the friendly atmosphere and professionalism as soon as you walk in. The reception staff are very polite, helpful and kind.',
  'Ola Ka':
    'I received all the information together with a questionnaire before I even registered, so I felt calm and knew what to expect.',
  'Tomasz Wasilewski':
    'It was a pleasure to talk to the smiling, very helpful lady at reception. No delay to the appointment is another plus.',
  'Bożena Banasiak':
    'Very friendly, professional and efficient patient service, tasteful and clean interiors. I am very happy with my visit.',
  'Angelika Kowalska':
    'I feel genuinely looked after during the clinical trial and treatment. Great commitment from the doctor and staff. Constant contact with a designated person, whatever the day or time.',
  'Ania Stachurska':
    'Contact with the staff is smooth and quick. The clinic staff are competent, helpful and warm. I feel cared for both medically and emotionally.',
  Joanna:
    'The doctor is a true physician who sees a fellow human being in the patient, not a clinical case. He gave me a lot of time. I came in stressed and left with a completely different outlook on life.',
  'Beata Rosiak':
    'A great specialist. Accurate diagnosis, short treatment and my problem is gone. An empathetic approach to the patient.',
  'Julia Dębińska':
    'I came with bowel problems that three other gastroenterologists had not been able to help with. Dr Drozda took wonderful care of me.',
  'Mariola Motyka':
    'I felt looked after from the moment I walked in. The team who examined me were completely professional. Further recommendations as advised by the doctor.',
  'Monika Bródka':
    'A friendly place, I am very satisfied. Lovely and very professional staff, and I did not wait long for my test.',
};

const MIESIACE: Record<string, string> = {
  styczeń: 'January',
  luty: 'February',
  marzec: 'March',
  kwiecień: 'April',
  maj: 'May',
  czerwiec: 'June',
  lipiec: 'July',
  sierpień: 'August',
  wrzesień: 'September',
  październik: 'October',
  listopad: 'November',
  grudzień: 'December',
};

const kiedyEn = (kiedy?: string) => kiedy?.replace(/^(\p{L}+)/u, (m) => MIESIACE[m] ?? m);

export const OPINIE_EN: Opinia[] = OPINIE.map((o) => ({
  ...o,
  tekst: TEKSTY_EN[o.autor] ?? o.tekst,
  kiedy: kiedyEn(o.kiedy),
}));

export const opinieDlaEn = (kategoria: KategoriaOpinii): Opinia[] =>
  OPINIE_EN.filter((o) => o.kategoria === kategoria);
