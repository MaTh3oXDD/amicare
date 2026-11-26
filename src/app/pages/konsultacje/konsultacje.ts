import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';
import { SPECJALIZACJE } from '../specjalizacja/models/specjalizacja-data';

@Component({
  selector: 'app-konsultacje',
  imports: [RouterLink, PageHero, PasekUbezpieczen],
  templateUrl: './konsultacje.html',
  styleUrl: './konsultacje.scss',
})
export class Konsultacje implements OnInit {
  protected seo = inject(Seo);

  protected readonly specjalizacje = SPECJALIZACJE;

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Konsultacje specjalistyczne - AmiCare Centrum Medyczne Łódź',
      description:
        'Prywatne konsultacje specjalistyczne w Łodzi: gastroenterologia, chirurgia, reumatologia, kardiologia, psychologia, dietetyka, proktologia. Bez kolejki.',
      path: '/konsultacje-specjalistyczne',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Konsultacje specjalistyczne', sciezka: '/konsultacje-specjalistyczne' },
    ]);
    this.seo.setJsonLd('ld-konsultacje', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Konsultacje specjalistyczne AmiCare Łódź',
      itemListElement: this.specjalizacje.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'MedicalWebPage',
          name: `${s.nazwa} Łódź`,
          url: `https://amicare.pl/konsultacje-specjalistyczne/${s.slug}`,
        },
      })),
    });
  }
}
