import { DiagnostykaEntry } from '../pages/badania-diagnostyczne/models/diagnostyka-data';

/* Angielski odpowiednik DIAGNOSTYKA. Slugi, kolejność i układ bloków jak w PL.
   Linki zostają polskie - szablon przepuszcza je przez pipe `lnk`. */
export const DIAGNOSTYKA_EN: DiagnostykaEntry[] = [
  {
    slug: 'diagnostyka-bolu-brzucha',
    nazwa: 'Abdominal pain diagnostics',
    kategoria: 'Diagnostic package',
    lead: 'A complete diagnostic package that includes a consultation, preparation and an endoscopy under general anaesthesia.',
    bloki: [
      {
        typ: 'ul',
        items: [
          'Doctor’s consultation + blood tests',
          'Bowel preparation for the procedure with an overnight stay (you can bring a companion)',
          'Colonoscopy + Gastroscopy under general anaesthesia',
          'Biopsy for histopathology, minor polypectomy',
          'Doctor’s consultation once the histopathology results are in (about a month after the test)',
        ],
      },
      { typ: 'cena', text: '3499zł' },
      {
        typ: 'linki',
        items: [
          {
            label: 'How to prepare for a colonoscopy?',
            link: '/pracownia-endoskopii/kolonoskopia',
          },
          {
            label: 'How to prepare for a gastroscopy?',
            link: '/pracownia-endoskopii/gastroskopia',
          },
        ],
      },
    ],
  },
  {
    slug: 'pomiar-tetna-i-cisnienia',
    nazwa: 'Pulse and blood pressure measurement',
    kategoria: 'Cardiology',
    lead: 'One of the most common diagnostic tests for assessing how the cardiovascular system works.',
    bloki: [
      {
        typ: 'p',
        text: 'Measuring blood pressure and pulse is one of the most common diagnostic tests that help assess how the cardiovascular system works.',
      },
      {
        typ: 'p',
        text: 'Regular monitoring of these parameters is especially important for people with high blood pressure, diabetes or heart disease, and for anyone who looks after a healthy lifestyle.',
      },
    ],
  },
  {
    slug: 'pomiar-masy-ciala',
    nazwa: 'Body weight measurement',
    kategoria: 'General diagnostics',
    lead: 'A quick and painless test done on a certified medical scale.',
    bloki: [
      { typ: 'h4', text: 'What does the test involve?' },
      {
        typ: 'p',
        text: 'Body weight is measured on a certified medical scale. The test is quick, painless and needs no special preparation.',
      },
      { typ: 'h4', text: 'Purpose of the test' },
      {
        typ: 'ul',
        items: [
          'assessing your current body weight',
          'monitoring changes in body weight over time',
          'checking how well dietary treatment is working',
          'assessing the risk of overweight, obesity or malnutrition',
          'supporting diagnosis of metabolic, gastroenterological, cardiological and endocrine diseases',
        ],
      },
      { typ: 'h4', text: 'How the test goes' },
      {
        typ: 'p',
        text: 'The patient stands on the scale in light clothing, without shoes. The result is read immediately and can be used to calculate BMI or compare with earlier measurements.',
      },
      { typ: 'h4', text: 'Who is it for?' },
      { typ: 'p', text: 'The test is recommended for people who are:' },
      {
        typ: 'ul',
        items: [
          'keeping track of their weight',
          'receiving dietary care',
          'living with chronic conditions that affect weight',
          'monitoring the effects of treatment or lifestyle changes',
        ],
      },
      { typ: 'p', text: 'Test time: about 1-2 minutes.' },
      { typ: 'h4', text: 'Preparing for the test' },
      {
        typ: 'p',
        text: 'No special preparation is needed. For the most comparable results, take measurements at a similar time of day.',
      },
    ],
  },
  {
    slug: 'pobranie-krwi',
    nazwa: 'Blood sampling',
    kategoria: 'Laboratory diagnostics',
    lead: 'One of the most common diagnostic tests for assessing how the cardiovascular system works.',
    bloki: [
      {
        typ: 'p',
        text: 'Measuring blood pressure and pulse is one of the most common diagnostic tests that help assess how the cardiovascular system works.',
      },
      {
        typ: 'p',
        text: 'Regular monitoring of these parameters is especially important for people with high blood pressure, diabetes or heart disease, and for anyone who looks after a healthy lifestyle.',
      },
    ],
  },
  {
    slug: 'badanie-holtera',
    nazwa: 'Holter monitoring',
    kategoria: 'Cardiology',
    lead: 'Continuous monitoring of the patient’s blood pressure for one or three days.',
    bloki: [
      {
        typ: 'p',
        text: 'Holter monitoring, both 24-hour and 72-hour, is a diagnostic procedure that continuously monitors the patient’s blood pressure over a set period, usually one or three days.',
      },
      {
        typ: 'p',
        text: 'Both types of blood pressure Holter monitoring are used mainly to diagnose blood pressure disorders such as hypertension, orthostatic hypotension and arrhythmias, and to monitor how well hypertension treatment is working.',
      },
      { typ: 'warianty', items: ['Blood pressure, 24h', 'Blood pressure, 72h'] },
    ],
  },
  {
    slug: 'badanie-ekg',
    nazwa: 'ECG',
    kategoria: 'Cardiology',
    lead: 'The basic diagnostic tool in cardiology, recording the electrical activity of the heart.',
    bloki: [
      {
        typ: 'p',
        text: 'A resting electrocardiogram (ECG) is a diagnostic procedure that records the electrical activity of the heart at rest.',
      },
      {
        typ: 'p',
        text: 'It is the basic diagnostic tool in cardiology, allowing a quick and safe assessment of heart health and the detection of potential heart problems.',
      },
    ],
  },
  {
    slug: 'badanie-usg',
    nazwa: 'Ultrasound',
    kategoria: 'Imaging',
    lead: 'A procedure that uses high-frequency sound waves to visualise internal tissues.',
    bloki: [
      {
        typ: 'p',
        text: 'Ultrasound (USG) is a diagnostic procedure that uses high-frequency sound waves to visualise the internal tissues of the patient’s body.',
      },
      {
        typ: 'p',
        text: 'Ultrasound is a valuable diagnostic tool in many areas of medicine, allowing doctors to assess patients’ health accurately and plan appropriate treatment and care.',
      },
      { typ: 'warianty', items: ['Abdominal', 'Rheumatological (joints)', 'Echocardiography'] },
    ],
  },
  {
    slug: 'leczenie-biologiczne',
    nazwa: 'Biological treatment',
    kategoria: 'Biological therapy',
    lead: 'Therapy with biological medicines for patients with advanced autoimmune diseases.',
    bloki: [
      {
        typ: 'p',
        text: 'Biological treatment is used in autoimmune diseases. It involves giving the patient biological medicines whose job is to reduce the body’s inflammatory response - that is, to ease symptoms and stop the disease from progressing. Biological therapy is intended for patients with advanced autoimmune diseases that do not respond to so-called "conventional treatment" and who cannot take part in clinical trials.',
      },
      { typ: 'p', text: 'Indications for biological treatment include:' },
      {
        typ: 'ul',
        items: [
          'rheumatic diseases (including rheumatoid arthritis, ankylosing spondylitis, juvenile idiopathic arthritis and psoriatic arthritis)',
          'inflammatory bowel disease (Crohn’s disease, ulcerative colitis)',
          'skin diseases (psoriasis, atopic dermatitis, idiopathic urticaria)',
        ],
      },
      {
        typ: 'p',
        text: 'At AmiCare Medical Centre we offer two medicines for biological therapy:',
      },
      { typ: 'warianty', items: ['Yuflyma (adalimumab)', 'Remsima (infliximab)'] },
      {
        typ: 'p',
        text: 'The whole course of biological treatment at our centre follows current guidelines and is supervised by specialists experienced in this field.',
      },
      {
        typ: 'cena',
        text: 'Set individually after the first specialist visit',
      },
    ],
  },
];
