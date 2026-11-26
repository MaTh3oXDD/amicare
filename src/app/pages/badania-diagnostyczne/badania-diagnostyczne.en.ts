import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadaniaDiagnostyczne, KATEGORIE, Kategoria } from './badania-diagnostyczne';
import { PageHero } from '../../components/page-hero/page-hero';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';
import { LnkPipe } from '../../i18n/lnk.pipe';
import { lokalizuj } from '../../i18n/lang';

/* Teksty kategorii po angielsku, w kolejności z wersji polskiej. Linki i ikony
   zostają z PL - szablon przepuszcza linki przez pipe `lnk`. */
const TEKSTY_EN = [
  {
    nazwa: 'Gastroenterology',
    opis: 'Digestive tract diagnostics, from history-taking to endoscopy.',
    badania: [
      [
        'Abdominal pain diagnostics',
        'We find the cause of your symptoms and choose further tests.',
      ],
      [
        'Colonoscopy',
        'Examination of the large intestine with a camera - detects polyps and inflammation.',
      ],
      ['Gastroscopy', 'A look into the oesophagus, stomach and duodenum through a thin endoscope.'],
    ],
  },
  {
    nazwa: 'Heart',
    opis: 'Basic diagnostics of the circulatory system.',
    badania: [
      [
        'Pulse and blood pressure measurement',
        'A quick check of heart function and blood pressure.',
      ],
      ['Holter monitoring', 'A 24-hour recording of heart activity during everyday activities.'],
      ['ECG', 'A recording of the heart’s electrical activity in a few minutes.'],
    ],
  },
  {
    nazwa: 'General tests',
    opis: 'Basic measurements and laboratory tests.',
    badania: [
      ['Body weight measurement', 'Checking body weight and BMI.'],
      ['Blood sampling', 'Taking a blood sample for laboratory tests.'],
      ['Ultrasound', 'Imaging of the abdominal organs with ultrasound waves.'],
    ],
  },
];

@Component({
  selector: 'app-badania-diagnostyczne-en',
  imports: [RouterLink, PageHero, PasekUbezpieczen, LnkPipe],
  templateUrl: './badania-diagnostyczne.en.html',
  styleUrl: './badania-diagnostyczne.scss',
})
export class BadaniaDiagnostyczneEn extends BadaniaDiagnostyczne {
  protected override readonly kategorie: Kategoria[] = KATEGORIE.map((k, i) => ({
    ...k,
    nazwa: TEKSTY_EN[i].nazwa,
    opis: TEKSTY_EN[i].opis,
    badania: k.badania.map((b, j) => ({
      ...b,
      nazwa: TEKSTY_EN[i].badania[j][0],
      opis: TEKSTY_EN[i].badania[j][1],
    })),
  }));

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Diagnostic tests - AmiCare Medical Centre Łódź',
      description:
        'Diagnostic tests in Łódź, Poland: abdominal pain diagnostics, colonoscopy, gastroscopy, ECG, ultrasound, Holter monitoring and blood sampling. AmiCare.',
      path: '/en/diagnostic-tests',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Diagnostic tests', sciezka: '/en/diagnostic-tests' }]);
    this.seo.setJsonLd('ld-diagnostyka', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Diagnostic tests at AmiCare Łódź',
      itemListElement: this.kategorie
        .flatMap((k) => k.badania)
        .map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'MedicalTest',
            name: b.nazwa,
            description: b.opis,
            url: `https://amicare.pl${lokalizuj(b.link, 'en')}`,
          },
        })),
    });
  }
}
