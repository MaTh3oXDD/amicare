import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PracowniaEndoskopii } from './pracownia-endoskopii';
import { PageHero } from '../../components/page-hero/page-hero';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';

const BADANIA_EN: { nazwa: string; link: string }[] = [
  { nazwa: 'Gastroscopy', link: '/en/endoscopy/gastroscopy' },
  { nazwa: 'Gastroscopy under sedation', link: '/en/endoscopy/gastroscopy-with-sedation' },
  {
    nazwa: 'Gastroscopy under general anaesthesia',
    link: '/en/endoscopy/gastroscopy-under-general-anaesthesia',
  },
  { nazwa: 'Colonoscopy', link: '/en/endoscopy/colonoscopy' },
  { nazwa: 'Colonoscopy under sedation', link: '/en/endoscopy/colonoscopy-with-sedation' },
  {
    nazwa: 'Colonoscopy under general anaesthesia',
    link: '/en/endoscopy/colonoscopy-under-general-anaesthesia',
  },
];

@Component({
  selector: 'app-pracownia-endoskopii-en',
  imports: [RouterLink, PageHero, PasekUbezpieczen],
  templateUrl: './pracownia-endoskopii.en.html',
  styleUrl: './pracownia-endoskopii.scss',
})
export class PracowniaEndoskopiiEn extends PracowniaEndoskopii {
  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Endoscopy unit - AmiCare Medical Centre Łódź',
      description:
        'A modern AmiCare endoscopy unit in Łódź, Poland: colonoscopy and gastroscopy. Choose a test to see the details, preparation and prices.',
      path: '/en/endoscopy',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' }]);
    this.seo.setJsonLd('ld-endoskopia', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Endoscopy at AmiCare Łódź',
      itemListElement: BADANIA_EN.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'MedicalProcedure',
          name: b.nazwa,
          url: `https://amicare.pl${b.link}`,
          procedureType: 'https://schema.org/DiagnosticProcedure',
        },
      })),
    });
  }
}
