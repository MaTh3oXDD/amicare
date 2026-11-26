import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHero } from '../../components/page-hero/page-hero';
import { Seo } from '../../services/seo';
import { CENNIK } from './models/cennik-data';
import { CenaPipe } from '../../utils/cena-pipe';
import { NotkaUbezpieczenie } from '../../components/notka-ubezpieczenie/notka-ubezpieczenie';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';

@Component({
  selector: 'app-cennik',
  imports: [RouterLink, PageHero, CenaPipe, NotkaUbezpieczenie, PasekUbezpieczen],
  templateUrl: './cennik.html',
  styleUrl: './cennik.scss',
})
export class Cennik implements OnInit {
  protected readonly seo = inject(Seo);

  protected readonly sekcje = CENNIK;

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Cennik - AmiCare Centrum Medyczne Łódź',
      description:
        'Cennik AmiCare Łódź: gastroskopia, kolonoskopia, konsultacje specjalistyczne, badania diagnostyczne. Ceny w dni robocze i w weekend.',
      path: '/cennik',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Cennik', sciezka: '/cennik' }]);
    this.seo.setJsonLd('ld-cennik', {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Cennik AmiCare Centrum Medyczne Łódź',
      url: 'https://amicare.pl/cennik',
      provider: {
        '@type': 'MedicalClinic',
        name: 'AmiCare Centrum Medyczne',
        url: 'https://amicare.pl/',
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

  /* Ceny z tabeli w formie Offer - Google czyta je przy zapytaniach "kolonoskopia Łódź cena". */
  protected oferty(): object[] {
    const oferty: object[] = [];
    for (const sekcja of this.sekcje) {
      for (const grupa of sekcja.grupy) {
        for (const wiersz of grupa.wiersze) {
          const cena = this.cenaSchema(wiersz.cena);
          if (!cena) continue;
          oferty.push({
            '@type': 'Offer',
            name: wiersz.usluga,
            ...cena,
            priceCurrency: 'PLN',
            availability: 'https://schema.org/InStock',
            url: `https://amicare.pl${this.adres(wiersz.link ?? '/cennik')}`,
          });
        }
      }
    }
    return oferty;
  }

  /** Adres podstrony w języku strony - wersja angielska zamienia go na /en/... */
  protected adres(link: string): string {
    return link;
  }

  /**
   * Cennik trzyma ceny jako tekst: "650 zł", "od 300 do 350 zł", "od 450zł",
   * "ustalana indywidualnie". Zlepienie wszystkich cyfr dałoby cenę 300350 -
   * dlatego widełki i "od" idą jako PriceSpecification, a opisowe pozycje
   * wypadają z listy zamiast trafiać do Google jako zmyślona kwota.
   */
  private cenaSchema(tekst: string): object | undefined {
    const liczby = tekst.match(/\d+(?:[ .]\d{3})*/g)?.map((l) => Number(l.replace(/[ .]/g, '')));
    if (!liczby?.length) return undefined;

    if (liczby.length > 1) {
      return {
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: Math.min(...liczby),
          maxPrice: Math.max(...liczby),
          priceCurrency: 'PLN',
        },
      };
    }
    if (/\b(od|from)\b/i.test(tekst)) {
      return {
        priceSpecification: {
          '@type': 'PriceSpecification',
          minPrice: liczby[0],
          priceCurrency: 'PLN',
        },
      };
    }
    return { price: liczby[0] };
  }
}
