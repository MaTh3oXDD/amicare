import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Konsultacje } from './konsultacje';
import { PageHero } from '../../components/page-hero/page-hero';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';
import { SPECJALIZACJE_EN } from '../../i18n/specjalizacje.en';

@Component({
  selector: 'app-konsultacje-en',
  imports: [RouterLink, PageHero, PasekUbezpieczen],
  templateUrl: './konsultacje.en.html',
  styleUrl: './konsultacje.scss',
})
export class KonsultacjeEn extends Konsultacje {
  protected override readonly specjalizacje = SPECJALIZACJE_EN;

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Specialist consultations - AmiCare Medical Centre Łódź',
      description:
        'Private specialist consultations in Łódź, Poland: gastroenterology, surgery, rheumatology, cardiology, psychology, dietetics, proctology. No waiting list.',
      path: '/en/specialist-consultations',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Specialist consultations', sciezka: '/en/specialist-consultations' },
    ]);
    this.seo.setJsonLd('ld-konsultacje', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Specialist consultations at AmiCare Łódź',
      itemListElement: this.specjalizacje.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'MedicalWebPage',
          name: `${s.nazwa} Łódź`,
          url: `https://amicare.pl/en/specialist-consultations/${s.slug}`,
        },
      })),
    });
  }
}
