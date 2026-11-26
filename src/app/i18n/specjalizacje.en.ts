import { SpecjalizacjaInfo } from '../pages/specjalizacja/models/specjalizacja-data';

/* Angielski odpowiednik SPECJALIZACJE (specjalizacja-data.ts). Kolejność
   specjalizacji, tabel cennika i pozycji musi być taka sama jak w wersji
   polskiej - cennik EN dobiera linki do podstron po indeksie z danych PL.
   `lekarze` zostaje bez zmian: to klucze do danych zespołu. */
export const SPECJALIZACJE_EN: SpecjalizacjaInfo[] = [
  {
    slug: 'gastroenterologia',
    nazwa: 'Gastroenterology',
    opis: [
      'Gastroenterology consultations, endoscopic diagnostics and treatment of digestive diseases in children and adults. You can book the consultation and the endoscopy in one place, at Romanowska 55N.',
      'We specialise in diagnosing conditions of the oesophagus, stomach, small intestine and large intestine, such as reflux, peptic ulcer disease, irritable bowel syndrome (IBS) and inflammatory bowel disease (e.g. Crohn’s disease and ulcerative colitis), as well as in the prevention and early detection of cancer.',
      'We run gastroenterology consultations for adults and children. During the visit the doctor takes a detailed history, reviews your test results and plans further diagnostics or treatment.',
      'We also provide biological treatment. It involves giving biological medicines that reduce the body’s inflammatory response, easing symptoms and stopping the disease from progressing. The therapy is intended for patients with advanced autoimmune diseases that do not respond to conventional treatment and who cannot take part in clinical trials.',
      'At AmiCare we use two medicines: Yuflyma (adalimumab) and Remsima (infliximab). The whole process follows current guidelines and is supervised by specialists experienced in this treatment. We set the cost individually after the first specialist visit.',
    ],
    listy: [
      {
        tytul: 'Our endoscopy unit performs',
        punkty: [
          'gastroscopy (examination of the upper digestive tract)',
          'colonoscopy (examination of the large intestine)',
        ],
      },
      {
        tytul: 'Types of anaesthesia',
        punkty: [
          'local anaesthesia (with lidocaine)',
          'sedation (intravenous sedation for comfort and less pain)',
          'anaesthesia given by an anaesthetist who is present throughout',
        ],
      },
      {
        tytul: 'Diagnostic and therapeutic procedures',
        punkty: [
          'polyp removal (polypectomy)',
          'taking biopsies for histopathology',
          'stopping minor bleeding in the digestive tract',
          'assessment of inflammatory and cancerous changes',
        ],
      },
      {
        tytul: 'Indications for biological treatment',
        punkty: [
          'inflammatory bowel disease: Crohn’s disease, ulcerative colitis',
          'rheumatic diseases: rheumatoid arthritis, ankylosing spondylitis, juvenile idiopathic arthritis, psoriatic arthritis',
          'skin diseases: psoriasis, atopic dermatitis, idiopathic urticaria',
        ],
      },
      {
        tytul: 'What the unit offers',
        punkty: [
          'high-resolution Fujifilm video system - small and flat lesions are easier to spot',
          'CO₂ insufflator instead of air - less pain and bloating during and after the test',
          'EMED diathermy - a polyp can be removed during the same test',
          'recovery room with vital-sign monitoring, about an hour after sedation',
          'test report straight after the procedure, histopathology result in 3-4 weeks',
        ],
      },
    ],
    kafelkiNaglowek: 'Biological therapy',
    kafelki: [
      {
        nazwa: 'Biological treatment',
        opis:
          'Therapy with biological medicines (Yuflyma, Remsima) in inflammatory bowel disease - ' +
          'Crohn’s disease and ulcerative colitis. The medicine is given under the supervision of the medical team.',
        link: '/badania-diagnostyczne/leczenie-biologiczne',
      },
    ],
    cenniki: [
      {
        naglowek: 'Consultations',
        weekend: false,
        pozycje: [
          { usluga: 'Gastroenterology consultation', cena: 'from 300 to 350 zł' },
          { usluga: 'Gastroenterology consultation at the weekend', cena: 'from 400 to 450 zł' },
          {
            usluga: 'Biological treatment (Yuflyma, Remsima)',
            cena: 'set individually after the first visit',
          },
        ],
      },
      {
        naglowek: 'Gastroscopy',
        weekend: true,
        pozycje: [
          {
            usluga: 'Gastroscopy (with Helicobacter pylori test)',
            cena: '550zł',
            cenaWeekend: '600zł',
          },
          {
            usluga: 'Gastroscopy under sedation (with Helicobacter pylori test)',
            cena: '700zł',
            cenaWeekend: '1100zł',
          },
          {
            usluga: 'Gastroscopy under general anaesthesia (with Helicobacter pylori test)',
            cena: '1000zł',
            cenaWeekend: 'n/d',
          },
        ],
      },
      {
        naglowek: 'Colonoscopy',
        weekend: true,
        pozycje: [
          { usluga: 'Colonoscopy', cena: '650zł', cenaWeekend: '700zł' },
          {
            usluga: 'Colonoscopy under sedation',
            cena: '800zł',
            cenaWeekend: '1200zł',
          },
          { usluga: 'Colonoscopy under general anaesthesia', cena: '1100zł', cenaWeekend: 'n/d' },
          { usluga: 'Sigmoidoscopy', cena: '500zł', cenaWeekend: 'n/d' },
        ],
      },
      {
        naglowek: 'Colonoscopy + Gastroscopy',
        weekend: true,
        pozycje: [
          { usluga: 'Colonoscopy + Gastroscopy', cena: '1100zł' },
          {
            usluga: 'Colonoscopy + Gastroscopy under sedation',
            cena: '1300zł',
            cenaWeekend: '2000zł',
          },
          { usluga: 'Colonoscopy + Gastroscopy under general anaesthesia', cena: '2000zł' },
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
    nazwa: 'Hepatology',
    opis: [
      'Hepatology deals with diseases of the liver, bile ducts and pancreas. Patients are most often referred for a hepatology consultation by a blood test result: raised liver enzymes (ALT, AST, GGT, bilirubin) or fatty liver described on an abdominal ultrasound.',
      'The liver does not hurt for a long time. Disease can develop for years without clear symptoms, and the first sign is often a test done for another reason. That is why an abnormal liver test result should not be left unexplained, even when you feel well.',
      'At AmiCare, hepatology consultations are run by Dr Joanna Zboińska, MD, PhD - an infectious disease specialist and hepatologist who performs liver elastography herself. During the visit she reviews your previous results, takes a detailed history and plans further diagnostics or treatment.',
      'We do the diagnostics on site: blood tests, abdominal ultrasound and - when the clinical picture calls for it - gastroscopy and colonoscopy in our endoscopy unit.',
      'During the consultation we perform liver elastography with a Hepatus device. A healthy liver is soft; a fibrotic liver becomes stiff, and an elastic wave travels faster through stiff tissue. The device sends such a wave through the skin and measures its speed, converting it into liver stiffness in kilopascals. The result corresponds to the degree of fibrosis on a scale from F0 to F4, where F4 means cirrhosis.',
      'The second measurement concerns fat. Fat in the liver damps the ultrasound wave, so the device calculates how much of it was lost on the way and gives the degree of steatosis from S0 to S3. One test therefore answers two questions at once: how much fat has built up in the liver and how far fibrosis has progressed.',
      'Hepatus also shows an ultrasound image, so the doctor sees where they are aiming - avoiding vessels, ribs and focal lesions that would distort the measurement. The device takes ten measurements in a row and rejects those taken at the wrong moment of breathing or with too much probe pressure. The result is the median of what remains.',
      'Until recently only a biopsy could give this answer: a needle, anaesthesia, several hours of observation and a risk of bleeding. Elastography takes a few minutes, does not break the skin and can be repeated every six months. In fatty liver disease, hepatitis B and C and autoimmune diseases it has replaced biopsy for routine monitoring - the needle is kept for cases where the diagnosis remains unclear.',
      'A repeat test shows the direction. Lower stiffness after a year of treatment means fibrosis is regressing; higher stiffness means the therapy needs to change. With fatty liver, the effects of diet and weight loss show up in the result earlier than in liver blood tests.',
    ],
    listy: [
      {
        tytul: 'We treat, among other things',
        punkty: [
          'fatty liver disease (including non-alcoholic)',
          'chronic viral hepatitis B and C',
          'autoimmune diseases of the liver and bile ducts',
          'drug-induced and toxic liver injury',
          'liver fibrosis and cirrhosis and their complications',
          'gallstones and bile duct diseases',
          'chronic pancreatitis',
        ],
      },
      {
        tytul: 'When to see a hepatologist',
        punkty: [
          'abnormal liver tests in blood results',
          'fatty liver or other liver changes described on ultrasound',
          'chronic fatigue, itchy skin, yellowing of the skin or eyes',
          'pain under the right ribs, nausea, loss of appetite',
          'diagnosed diabetes, obesity or lipid disorders - these are risk factors for fatty liver',
          'long-term use of medicines that strain the liver',
        ],
      },
      {
        tytul: 'Diagnostics available on site',
        punkty: [
          'blood sampling and laboratory tests',
          'abdominal ultrasound',
          'liver elastography with a Hepatus device - fibrosis and steatosis',
          'gastroscopy and colonoscopy in the endoscopy unit',
          'biopsies for histopathology during endoscopy',
        ],
      },
      {
        tytul: 'Elastography step by step',
        punkty: [
          'come fasting - your last meal at least 3 hours before the test',
          'you lie on your back with your right arm behind your head to open up the ribs',
          'the doctor applies gel to the skin and places the probe between the ribs on the right side',
          'you hold your breath for a second at each measurement - there are about ten',
          'the whole test takes 5-10 minutes, does not hurt and needs no anaesthesia',
          'you get the result straight away, together with the doctor’s explanation',
        ],
      },
      {
        tytul: 'When elastography makes sense',
        punkty: [
          'fatty liver described on ultrasound - it shows whether the tissue is already damaged',
          'chronic viral hepatitis B or C',
          'raised liver enzymes that persist despite treatment',
          'a check after a year of diet and weight loss - whether the changes have reversed',
          'type 2 diabetes and obesity, where the liver can become fibrotic without symptoms',
          'long-term use of medicines that strain the liver',
        ],
      },
      {
        tytul: 'When the result may be unreliable',
        punkty: [
          'ascites - fluid in the abdomen scatters the wave',
          'narrow spaces between the ribs where the probe cannot be placed',
          'severe obesity, where the wave has too long a path through the tissue under the skin',
          'acute hepatitis and venous congestion in heart failure - swelling inflates the stiffness',
          'a recent meal, which is why the test is done fasting',
        ],
      },
    ],
    cenniki: [
      {
        naglowek: 'Consultations',
        weekend: false,
        pozycje: [
          { usluga: 'Hepatology consultation', cena: '300 zł' },
          { usluga: 'Hepatology consultation with liver elastography', cena: '400 zł' },
        ],
      },
    ],
    lekarze: ['Dr n. med. Joanna Zboińska'],
  },
  {
    slug: 'chirurgia',
    nazwa: 'Surgery',
    opis: ['Surgical consultations and minor outpatient procedures, with no hospital stay.'],
    listy: [
      {
        tytul: 'Our services include',
        punkty: [
          'surgical consultations',
          'removal of stitches',
          'changing dressings',
          'removal of skin moles',
          'assessment for further surgical treatment',
          'follow-up after procedures',
        ],
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Surgical consultation', cena: '350zł' },
          { usluga: 'Stitch removal with consultation', cena: 'from 450zł' },
          { usluga: 'Follow-up visit', cena: '200zł' },
          { usluga: 'Incision of a perianal haematoma', cena: 'from 700zł' },
          { usluga: 'Dressing change', cena: 'from 250zł' },
          { usluga: 'Removal of skin moles', cena: '350-600zł (each additional 100zł)' },
        ],
      },
    ],
    lekarze: ['Dr n. med. Rafał Drozda'],
  },
  {
    slug: 'reumatologia',
    nazwa: 'Rheumatology',
    opis: [
      'We diagnose and treat musculoskeletal and rheumatic conditions. We help patients living with joint pain, inflammation and autoimmune diseases.',
      'Modern imaging allows a fast and precise assessment of the patient’s health.',
    ],
    listy: [
      {
        tytul: 'Our services include',
        punkty: [
          'rheumatology consultations',
          'musculoskeletal ultrasound (joints, tendons, soft tissues)',
          'diagnosis of inflammatory and degenerative changes',
          'monitoring the course of treatment',
        ],
      },
    ],
    kafelkiNaglowek: 'Biological therapy',
    kafelki: [
      {
        nazwa: 'Biological treatment',
        opis:
          'Therapy with biological medicines (Yuflyma, Remsima) in rheumatoid and psoriatic arthritis, ' +
          'ankylosing spondylitis and juvenile idiopathic arthritis.',
        link: '/badania-diagnostyczne/leczenie-biologiczne',
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Rheumatology consultation', cena: '300zł' },
          { usluga: 'Shoulder ultrasound', cena: '200zł' },
          { usluga: 'Hand ultrasound', cena: '200zł' },
          { usluga: 'Knee joint ultrasound', cena: '200zł' },
          { usluga: 'Ankle joint ultrasound', cena: '200zł' },
          { usluga: 'Elbow joint ultrasound', cena: '200zł' },
          { usluga: 'Ultrasound of both shoulder joints', cena: '300zł' },
          { usluga: 'Ultrasound of both knee joints', cena: '300zł' },
          { usluga: 'Ultrasound of both ankle joints', cena: '300zł' },
        ],
      },
    ],
    lekarze: ['Dr Joanna Kowalska-Majka', 'lek. Natalia Wilińska-Spałka'],
  },
  {
    slug: 'kardiologia',
    nazwa: 'Cardiology',
    opis: [
      'Cardiology consultations, prevention and treatment of heart and circulatory diseases.',
      'We do the tests on site: resting ECG, ECG with a cardiologist’s report and Holter monitoring.',
    ],
    listy: [
      {
        tytul: 'Our services include',
        punkty: [
          'cardiology consultations',
          'ECG (electrocardiography)',
          'heart ECHO (echocardiography)',
          'cardiovascular risk assessment',
          'diagnosis of heart rhythm disorders and high blood pressure',
        ],
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Cardiology consultation', cena: '250zł' },
          { usluga: 'Cardiology consultation + ECHO', cena: '350zł' },
          { usluga: 'Heart ultrasound (echocardiogram)', cena: '220zł' },
          { usluga: 'Resting ECG', cena: '40zł' },
          { usluga: 'Resting ECG with a cardiologist’s report', cena: '90zł' },
        ],
      },
    ],
    lekarze: ['lek. Łukasz Spadliński', 'Dr n.med. Adam Rafał Poliwczak'],
  },
  {
    slug: 'medycyna-rodzinna',
    nazwa: 'Family medicine',
    opis: [
      'A family doctor takes you from the first symptom to a diagnosis: examines you, orders tests, explains the results and refers you to a specialist only when needed. It is the shortest route when you do not know who to see.',
      'We see adults and children. The visit includes a history, a physical examination and a plan for what comes next - with a prescription, sick note or referral for tests done here on site.',
      'Consultations are run by Kacper Mazur, MD, a doctor training in family medicine who also works in travel medicine and obesity treatment.',
    ],
    listy: [
      {
        tytul: 'Our services include',
        punkty: [
          'internal medicine and paediatric consultations',
          'interpretation of laboratory and imaging results',
          'managing chronic conditions: high blood pressure, diabetes, lipid disorders',
          'acute infections - diagnosis and treatment',
          'prescriptions, sick notes and referrals for further diagnostics',
          'assessment for vaccinations and consultations before travelling abroad',
          'obesity treatment and supervised weight loss',
        ],
      },
      {
        tytul: 'When to book a visit',
        punkty: [
          'symptoms where you do not know which specialist to see',
          'an abnormal blood test result that needs discussing',
          'a chronic condition that needs review and adjustment of treatment',
          'fever, cough, sore throat and other infections',
          'a planned trip to a country with different sanitary conditions',
        ],
      },
    ],
    cenniki: [],
    lekarze: ['lek. Kacper Mazur'],
  },
  {
    slug: 'dermatologia',
    nazwa: 'Dermatology',
    opis: [
      'We diagnose and treat skin, hair and nail conditions in adults and children. The basis of each visit is examining lesions with a dermatoscope - magnification shows structure invisible to the naked eye.',
      'We manage chronic conditions that need long treatment: psoriasis, atopic dermatitis and acne. In these conditions results come from a plan spread over months, not a one-off prescription, so we book follow-up visits and adjust the therapy as we go.',
      'Consultations are run by Klaudia Kubikowska-Mazur, MD, a member of the Polish Dermatological Society and the European Academy of Dermatology and Venereology.',
    ],
    listy: [
      {
        tytul: 'Our services include',
        punkty: [
          'dermatology consultations for adults and children',
          'dermoscopic assessment of moles',
          'treatment of psoriasis, atopic dermatitis and acne',
          'diagnosis and treatment of fungal infections of the skin and nails',
          'hair and scalp conditions - hair loss, dandruff',
          'allergic skin conditions, including urticaria',
        ],
      },
      {
        tytul: 'When to see a dermatologist',
        punkty: [
          'a mole that changes shape, colour or size',
          'a rash, itching or skin changes that persist despite treatment',
          'recurring acne in a teenager or adult',
          'nail changes: discolouration, brittleness, thickened nail plate',
          'hair loss or thinning hair',
        ],
      },
    ],
    cenniki: [],
    lekarze: ['lek. Klaudia Kubikowska-Mazur'],
  },
  {
    slug: 'psychologia',
    nazwa: 'Psychology',
    opis: [
      'We provide psychological consultations, therapy and assessment for children, adolescents and adults.',
      'Our team of qualified psychologists, therapists and mediators combines many years of experience with an empathetic approach to every patient. We work with people of all ages and in many different life situations, offering professional help based on sound knowledge and respect.',
      'We choose the form of therapy after understanding the patient’s situation - to suit their abilities, goals and pace.',
      'We create an atmosphere of understanding, kindness and trust. Our consulting rooms are a space where you can speak freely, without judgement or fear.',
      'We also support patients living with chronic illness - including inflammatory bowel disease and other digestive conditions - and people experiencing anxiety and chronic stress.',
      'The first visit lasts 50 minutes and is used to understand the problem and agree on the next steps.',
    ],
    listy: [
      {
        tytul: 'What we offer',
        punkty: [
          'A complete psychological service - assessment, therapy and specialist support tailored to individual needs',
          'Psychological assessment - we use modern methods such as the Stanford-Binet intelligence test',
          'Social Skills Training (TUS), an effective method that helps children and adolescents build relationships, assertiveness and emotional control',
          'Psychological support in chronic illness - work with gastroenterology patients (including Crohn’s disease and ulcerative colitis) at every stage: diagnosis, flare-ups, hospital stays',
          'Working with anxiety and stress - understanding your own reactions, managing tension, self-regulation techniques (Rational Behaviour Therapy, Solution-Focused Therapy, coaching)',
        ],
      },
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [
          { usluga: 'Consultation (50 minutes) - first visit', cena: '220 zł' },
          { usluga: 'Consultation (50 minutes) - follow-up visit', cena: '200 zł' },
          { usluga: 'Psychological therapy (50 minutes) - first visit', cena: '220 zł' },
          { usluga: 'Psychological therapy (50 minutes) - follow-up visit', cena: '200 zł' },
          { usluga: 'Mediation (60 minutes) - first visit', cena: '450 zł' },
          { usluga: 'Mediation (60 minutes) - follow-up visit', cena: '400 zł' },
          { usluga: 'Psychologist’s certificate', cena: '160 zł' },
          { usluga: 'Psychological opinion', cena: '160 zł' },
          { usluga: 'Diagnostic consultation', cena: '280 zł' },
          { usluga: 'Stanford-Binet Intelligence Scales, 5th ed. (SB5)', cena: '300 zł' },
          {
            usluga:
              'Autism spectrum assessment (5 visits) without ADOS + doctor’s visit as per price list',
            cena: 'from 2100 zł',
          },
          {
            usluga:
              'Autism spectrum assessment (5 visits) with ADOS + doctor’s visit as per price list',
            cena: 'from 3000 zł',
          },
          {
            usluga: 'ADOS test - test report, 50-minute interview + test (2x50 minutes)',
            cena: 'from 1200 zł',
          },
          {
            usluga: 'MMPI-2 - first visit interview, second and third visit test',
            cena: '1100-1400 zł',
          },
        ],
      },
    ],
    lekarze: ['Dominika Buczyńska', 'Paulina Wesołek'],
  },
  {
    slug: 'dietetyka',
    nazwa: 'Dietetics',
    opis: [
      'We offer professional dietary support based on an individual approach to each patient’s needs. We help improve eating habits, lose weight, build a healthy body and support the treatment of various conditions with diet.',
      'Every meal plan is based on a detailed interview that takes into account lifestyle, physical activity, test results and any coexisting conditions.',
      'We help you achieve lasting results in a healthy and safe way.',
    ],
    listy: [
      {
        tytul: 'Our services include',
        punkty: [
          'dietary consultations',
          'follow-up visits to monitor progress',
          'body composition analysis (including body fat, muscle mass and hydration)',
          'individual meal plans suited to your lifestyle, preferences and health',
          'meal plans for 7, 14, 21 and 30 days',
        ],
      },
      {
        tytul: 'Why choose our dietary care',
        punkty: [
          'meal plans that fit your daily routine',
          'recommendations you can keep up for longer than a month',
          'weight measured on a certified medical scale at every follow-up visit',
        ],
      },
    ],
    cenniki: [],
    lekarze: ['mgr Paulina Kruk', 'Oliwia Ścigalska'],
  },
  {
    slug: 'proktologia',
    nazwa: 'Proctology',
    opis: [
      'Proctology is the field of medicine that deals with the diagnosis, treatment and prevention of diseases of the final part of the digestive tract - the rectum, anal canal and the area around the anus. Although proctological conditions are often embarrassing for patients, early diagnosis and proper treatment effectively relieve symptoms and prevent more serious complications.',
      'We diagnose and treat haemorrhoids, anal fissures, fistulas, perianal abscesses, polyps and other diseases of the final part of the large intestine.',
      'Symptoms that should prompt a visit to a proctologist include pain when passing stools, rectal bleeding, itching, burning, discomfort or a feeling of incomplete emptying, as well as chronic constipation or diarrhoea. Many proctological conditions develop gradually, so do not put off seeing a specialist.',
      'Patients of the AmiCare proctology clinic are cared for by Dr Rafał Drozda, MD, PhD - a specialist in general and oncological surgery, gastroenterologist and proctologist who has diagnosed and treated digestive and proctological conditions for many years.',
    ],
    cenniki: [
      {
        weekend: false,
        pozycje: [{ usluga: 'Proctology consultation', cena: '350zł' }],
      },
    ],
    lekarze: ['Dr n. med. Rafał Drozda'],
  },
];
