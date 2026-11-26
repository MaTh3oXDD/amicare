import { Doctor } from '../models/doctor';

/* Zespół po angielsku. Kluczem jest polskie `name` z doctor.ts - od niego
   liczony jest slug profilu, więc w danych zostaje bez zmian. Na ekran
   po angielsku idzie nazwaEn(name) i teksty z OSOBY_EN. */

/* Polskie tytuły zawodowe i naukowe -> zapis używany w krajach anglojęzycznych. */
const TYTULY: [RegExp, (reszta: string) => string][] = [
  [/^Prof\. dr hab\. n\. ?med\.\s+/i, (r) => `Prof. ${r}, MD, PhD`],
  [/^Dr hab\., prof\. uczelni\s+/i, (r) => `Assoc. Prof. ${r}, MD, PhD`],
  [/^dr n\. ?med\. i n\. o zdr\.\s+/i, (r) => `Dr ${r}, MD, PhD`],
  [/^dr n\. ?med\.\s+/i, (r) => `Dr ${r}, MD, PhD`],
  [/^dr\s+/i, (r) => `Dr ${r}`],
  [/^lek\.\s+/i, (r) => `${r}, MD`],
  [/^mgr\s+/i, (r) => `${r}, MSc`],
];

export function nazwaEn(name: string): string {
  for (const [wzor, zapis] of TYTULY) {
    if (wzor.test(name)) return zapis(name.replace(wzor, ''));
  }
  return name;
}

type TekstOsoby = Pick<Doctor, 'title'> & Partial<Pick<Doctor, 'titleProfil' | 'bio'>>;

const PIELEGNIARKA: TekstOsoby = { title: 'Nurse' };

export const OSOBY_EN: Record<string, TekstOsoby> = {
  'Dr n. med. Rafał Drozda': {
    title: 'Specialist in general and oncological surgery. Gastroenterologist, proctologist.',
    bio: 'A specialist in general and oncological surgery who for years has focused mainly on treating digestive diseases and on proctology.',
  },
  'lek. Magdalena Barańska': {
    title: 'Gastroenterologist',
    bio: 'Her professional interests centre on diagnosing and treating mainly inflammatory bowel disease (ulcerative colitis, Crohn’s disease), as well as acute and chronic pancreatitis.',
  },
  'lek. Karolina Kabot': { title: 'Anaesthetist' },
  'lek. Leszek Weber': { title: 'Anaesthetist' },
  'Dr n.med. Jacek Przybyła': {
    title: 'Specialist in urology',
    bio: 'He graduated from the Faculty of Medicine of the Medical Academy in Łódź and in 2008 became a European specialist in urology.',
  },
  'Dr n.med. Krzysztof Grzegorczyk': {
    title: 'Specialist in internal medicine, gastroenterology and infectious diseases',
    bio: 'He graduated from the Military Medical Academy in Łódź and in 1986 obtained a doctorate in medical sciences.',
  },
  'Dr Karolina Niczyporuk': {
    title: 'Specialist in paediatric otolaryngology',
    bio: 'She graduated from the Military Medical Faculty of the Medical University of Łódź. She currently works as a Junior Assistant at the Department of Paediatric Otolaryngology, Audiology and Phoniatrics.',
  },
  'lek. Julia Banasik': {
    title: 'Gastroenterologist',
    bio: 'In her clinical work she diagnoses and treats digestive diseases, with a particular interest in inflammatory bowel disease and diverticular disease.',
  },
  'Prof. dr hab. n.med. Joanna Jerzyńska': {
    title: 'Specialist in paediatrics and allergology',
    bio: 'She graduated from the Medical Academy in Łódź and in 2001 became a specialist in paediatrics (1st degree) and obtained a doctorate in medical sciences.',
  },
  'lek. Łukasz Spadliński': {
    title: 'Cardiologist',
    bio: 'A cardiology specialist. Since 2019 he has worked at the Department of Cardiology of the Central Clinical Hospital of the Medical University of Łódź, where he diagnoses and treats heart disease every day.',
  },
  'Dominika Buczyńska': {
    title: 'Psychologist',
    bio: 'She works with children, adolescents and adults, and specialises in early developmental support for young children.',
  },
  'Paulina Wesołek': {
    title: 'Psychologist',
    titleProfil: 'Psychologist, coach',
    bio: 'I support adults and young adults through difficult moments in life, helping them cope with stress, anxiety, difficult emotions and challenges that affect their daily functioning.',
  },
  'Dr n.med. Natalia Zawada-Kornalewicz': {
    title: 'Specialist in internal medicine, diabetology and endocrinology',
    bio: 'She graduated from the Medical University of Łódź and went on to obtain a doctorate in medical sciences.',
  },
  'dr n. med. Hubert Zatorski': {
    title: 'Gastroenterologist',
    bio: 'Member of scientific societies: the Polish Society of Gastroenterology, the European Society of Gastrointestinal Endoscopy (ESGE) and the Polish Society for Parenteral, Enteral Nutrition and Metabolism (POLSPEN).',
  },
  'Dr n.med. Agnieszka Bała': {
    title: 'Specialist in internal medicine and clinical pharmacology',
    bio: 'She graduated from the Faculty of Medicine of the Medical Academy in Łódź and also holds a doctorate in medical sciences.',
  },
  'Dr n.med. Dorota Czech': {
    title: 'Specialist in otolaryngology, especially paediatric',
    bio: 'She graduated from the Faculty of Medicine of the Medical University of Łódź and continued her education in doctoral studies at the same university.',
  },
  'Dr Joanna Kowalska-Majka': {
    title: 'Specialist in rheumatology and internal medicine',
    bio: 'She graduated from the Faculty of Medicine of the Medical University of Łódź.',
  },
  'lek. Michał Stasiak': {
    title: 'Gastroenterologist',
    bio: 'His professional interests are inflammatory diseases of the pancreas (acute and chronic pancreatitis) and pancreatic cancer, as well as inflammatory bowel disease.',
  },
  'dr n. med. Dariusz Krzyczmanik': {
    title: 'Infectious disease specialist',
    bio: 'A specialist in internal medicine and infectious diseases with many years of clinical experience. He diagnoses and treats internal and infectious diseases in adults and children.',
  },
  'dr n. med. Milena Padysz': {
    title: 'Gastroenterologist',
    bio: 'In her work she diagnoses and treats digestive diseases, especially inflammatory bowel disease, diverticular disease of the colon and functional bowel disorders.',
  },
  'dr n. med. i n. o zdr. Danuta Domżał-Magrowska': {
    title: 'Specialist in gastroenterology and internal medicine',
    bio: 'A specialist in gastroenterology and internal medicine. She graduated with honours from the Faculty of Medicine of the Medical University.',
  },
  'Dr hab., prof. uczelni Mariola Świderek-Matysiak': {
    title: 'Specialist in neurology and doctor of medicine',
    bio: 'She graduated with honours from the Medical Academy in Łódź. In 1998 she began doctoral studies at the same university.',
  },
  'Dr Katarzyna Przybyłowska-Kustosik': {
    title: 'Specialist in psychiatry',
    bio: 'She graduated from the Faculty of Medicine of the Medical University of Białystok and completed a psychotherapy course at the Milton Erickson Institute in Łódź.',
  },
  'Dr n. med. Izabela Kubińska': {
    title: 'Specialist in paediatrics and gastroenterology',
    bio: 'She graduated from the Faculty of Medicine of the Medical University of Łódź, specialised in paediatrics and gastroenterology, and obtained a doctorate in medical sciences.',
  },
  'Dr n. med. Aleksandra Bała-Wojsznis': {
    title: 'Specialist in dermatology and venereology',
    bio: 'She graduated from the Military Medical Faculty of the Medical Academy in Łódź. She has been a co-investigator in clinical trials since 2008.',
  },
  'Dr n. med. Joanna Zboińska': {
    title: 'Infectious disease specialist, hepatologist',
    bio: 'She treats liver and infectious diseases and performs liver elastography. She gained experience at leading European centres, including in London.',
  },
  'lek. Natalia Wilińska-Spałka': {
    title: 'Rheumatologist',
    bio: 'She diagnoses and treats inflammatory joint diseases, connective tissue diseases, gout and osteoporosis. She works at the Department of Rheumatology of the Copernicus Hospital in Łódź.',
  },
  'lek. Kacper Mazur': {
    title: 'Family doctor, primary care physician',
    bio: 'He provides consultations in family medicine, travel medicine and obesity treatment. He graduated with honours from the Medical University of Łódź and completed postgraduate studies in travel and extreme medicine at the Jagiellonian University.',
  },
  'lek. Klaudia Kubikowska-Mazur': {
    title: 'Dermatologist',
    bio: 'She treats acute and chronic skin diseases in adults and children - psoriasis, atopic dermatitis, acne, hair and nail conditions. She is training at the Department of Dermatology, Paediatric and Oncological Dermatology of the Biegański Hospital in Łódź.',
  },
  'Dr n.med. Adam Rafał Poliwczak': {
    title: 'Specialist in cardiology and internal medicine',
    bio: 'He graduated from the Military Medical Academy in Łódź and in 2003 obtained a doctorate in medical sciences.',
  },
  'mgr Paulina Kruk': {
    title: 'Dietitian | Individual diet therapy and changing eating habits',
    bio: 'A qualified dietitian experienced in working with patients, offering a personalised approach and practical dietary advice.',
  },
  'Oliwia Ścigalska': {
    title: 'Qualified clinical dietitian',
    bio: 'A qualified clinical dietitian, graduate of the Medical University of Łódź and author of articles for Dietetycy.org.pl.',
  },
  'Adam Juszczak': {
    title: 'President of the Board, owner and co-founder of AmiCare sp. z o.o. sp.k.',
    bio: 'A graduate of the University of Wrocław. Active in the medical sector since 2003. Open to new challenges, both at AmiCare and in sport.',
  },
  'Michał Bytomski': {
    title: 'President, owner and co-founder of AmiCare Medical Centre',
    bio: 'A graduate of the Maritime Academy in Szczecin. A qualified specialist who has worked in the maritime industry for years.',
  },
  'Marlena Serwacińska': {
    title: 'Manager of AmiCare Medical Centre',
    bio: 'Since 2015 she has worked in hospitals as a nurse, where she came to know patients’ needs and problems.',
  },
  'Anna Góra': {
    title: 'Clinical research site manager',
    bio: 'A graduate of the Medical University of Łódź. She has worked in the healthcare sector for over 20 years.',
  },
  'Jakub Majka': {
    title: 'Medical Centre Manager for medical services',
    bio: 'He began his professional career right here at AmiCare Medical Centre.',
  },
  'Maria Smul': {
    title: 'Clinical trial coordinator',
    bio: 'By education a Master of Engineering in Biotechnology, a graduate of Lodz University of Technology. She has many years of experience in clinical trials.',
  },
  'Dorota Sobczyk-Cłapa': {
    title: 'Clinical trial coordinator',
    bio: 'She graduated from the University of Łódź with a master’s degree in chemistry and also completed a pharmacy technician course that qualifies her to work in a pharmacy.',
  },
  'Karolina Szcześniak': {
    title: 'Clinical trial coordinator',
    bio: 'She began working in clinical trials in 2011 and has held various positions since.',
  },
  'Hubert Sadowski': {
    title: 'Nurse',
    bio: 'A nurse with experience gained in a hospital emergency department.',
  },
  'Angelika Jurkiewicz': {
    title: 'Clinical research nurse',
    bio: 'A nurse with experience gained working with paediatric patients.',
  },
  'Dorota Dutkiewicz': PIELEGNIARKA,
  'Marta Galoch': PIELEGNIARKA,
  'Małgorzata Pietrzykowska': PIELEGNIARKA,
  'Ewa Kaczmarek': PIELEGNIARKA,
  'Katarzyna Mirecka': PIELEGNIARKA,
  'Natalka Swiniarska': PIELEGNIARKA,
  'Damian Stefański': PIELEGNIARKA,
  'Damian Szczapa': PIELEGNIARKA,
  'Anna Hydzińska': PIELEGNIARKA,
  'Bartek Depczyński': PIELEGNIARKA,
  'Mateusz Szpunar': PIELEGNIARKA,
  'Jarosław Preś': PIELEGNIARKA,
  'Bożena Skrzydlak': PIELEGNIARKA,
  'Karolina Berkowska': { title: 'Paramedic' },
  'Michał Tersa': { title: 'Paramedic' },
  'Wojciech Wolski': PIELEGNIARKA,
};

/** Osoba z angielskimi tekstami. `name` zostaje polskie (klucz i slug). */
export function osobaEn(d: Doctor): Doctor {
  const t = OSOBY_EN[d.name];
  return t ? { ...d, ...t } : d;
}
