import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Wspolpracujemy } from './wspolpracujemy';
import { PageHero } from '../../components/page-hero/page-hero';
import { GRUPY_PARTNEROW_EN } from '../../i18n/partnerzy.en';

@Component({
  selector: 'app-wspolpracujemy-en',
  imports: [PageHero, RouterLink],
  templateUrl: './wspolpracujemy.en.html',
  styleUrl: './wspolpracujemy.scss',
})
export class WspolpracujemyEn extends Wspolpracujemy {
  protected override readonly grupy = GRUPY_PARTNEROW_EN;

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Our partners - insurers and partners | AmiCare Łódź',
      description:
        'AmiCare accepts policies and subscription plans from Allianz, Generali, LUX MED, Medicover, POLMED, PZU Zdrowie, Saneo and Telemedi.',
      path: '/en/about-us/partners',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'About us', sciezka: '/en/about-us' },
      { nazwa: 'Our partners', sciezka: '/en/about-us/partners' },
    ]);

    this.seo.setJsonLd('ld-partnerzy', {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Our partners - AmiCare',
      url: 'https://amicare.pl/en/about-us/partners',
      about: {
        '@type': 'MedicalOrganization',
        name: 'AmiCare Medical Centre',
        url: 'https://amicare.pl/en',
        telephone: '+48422890250',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'ul. Romanowska 55N',
          addressLocality: 'Łódź',
          addressCountry: 'PL',
        },
      },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Partners and insurers',
        itemListElement: this.grupy
          .flatMap((g) => g.partnerzy)
          .map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'Organization',
              name: p.nazwa,
              description: p.opis,
              ...(p.logo ? { logo: `https://amicare.pl/${p.logo}` } : {}),
              ...(p.url ? { url: p.url } : {}),
            },
          })),
      },
    });
  }
}
