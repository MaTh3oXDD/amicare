import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cennik } from './cennik';
import { PageHero } from '../../components/page-hero/page-hero';
import { CenaPipe } from '../../utils/cena-pipe';
import { NotkaUbezpieczenie } from '../../components/notka-ubezpieczenie/notka-ubezpieczenie';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';
import { CENNIK_EN } from './models/cennik-data';
import { LnkPipe } from '../../i18n/lnk.pipe';
import { lokalizuj } from '../../i18n/lang';

@Component({
  selector: 'app-cennik-en',
  imports: [RouterLink, PageHero, CenaPipe, NotkaUbezpieczenie, PasekUbezpieczen, LnkPipe],
  templateUrl: './cennik.en.html',
  styleUrl: './cennik.scss',
})
export class CennikEn extends Cennik {
  protected override readonly sekcje = CENNIK_EN;

  protected override adres(link: string): string {
    return lokalizuj(link, 'en');
  }

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Prices - AmiCare Medical Centre Łódź',
      description:
        'AmiCare Łódź prices: gastroscopy, colonoscopy, specialist consultations, diagnostic tests. Weekday and weekend prices.',
      path: '/en/prices',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Prices', sciezka: '/en/prices' }]);
    this.seo.setJsonLd('ld-cennik', {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'AmiCare Medical Centre Łódź price list',
      url: 'https://amicare.pl/en/prices',
      provider: {
        '@type': 'MedicalClinic',
        name: 'AmiCare Medical Centre',
        url: 'https://amicare.pl/en',
        telephone: '+48 42 28 90 250',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ul. Romanowska 55N',
          postalCode: '91-174',
          addressLocality: 'Łódź',
          addressCountry: 'PL',
        },
      },
      itemListElement: this.oferty(),
    });
  }
}
