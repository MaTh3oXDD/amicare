import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';

export interface Badanie {
  nazwa: string;
  link: string;
  opis: string;
  icon:
    | 'brzuch'
    | 'kolonoskopia'
    | 'gastroskopia'
    | 'puls'
    | 'holter'
    | 'ekg'
    | 'waga'
    | 'krew'
    | 'usg';
}

export interface Kategoria {
  nazwa: string;
  opis: string;
  badania: Badanie[];
}

export const KATEGORIE: Kategoria[] = [
  {
    nazwa: 'Gastroenterologia',
    opis: 'Diagnostyka przewodu pokarmowego, od wywiadu po endoskopię.',
    badania: [
      {
        nazwa: 'Diagnostyka bólu brzucha',
        link: '/badania-diagnostyczne/diagnostyka-bolu-brzucha',
        opis: 'Ustalamy przyczynę dolegliwości i dobieramy dalsze badania.',
        icon: 'brzuch',
      },
      {
        nazwa: 'Kolonoskopia',
        link: '/pracownia-endoskopii/kolonoskopia',
        opis: 'Ocena jelita grubego kamerą - wykrywa polipy i stany zapalne.',
        icon: 'kolonoskopia',
      },
      {
        nazwa: 'Gastroskopia',
        link: '/pracownia-endoskopii/gastroskopia',
        opis: 'Wgląd w przełyk, żołądek i dwunastnicę przez cienki endoskop.',
        icon: 'gastroskopia',
      },
    ],
  },
  {
    nazwa: 'Serce',
    opis: 'Podstawowa diagnostyka układu krążenia.',
    badania: [
      {
        nazwa: 'Pomiar tętna i ciśnienia',
        link: '/badania-diagnostyczne/pomiar-tetna-i-cisnienia',
        opis: 'Szybka kontrola pracy serca i ciśnienia krwi.',
        icon: 'puls',
      },
      {
        nazwa: 'Badanie Holtera',
        link: '/badania-diagnostyczne/badanie-holtera',
        opis: 'Całodobowy zapis pracy serca podczas codziennych aktywności.',
        icon: 'holter',
      },
      {
        nazwa: 'Badanie EKG',
        link: '/badania-diagnostyczne/badanie-ekg',
        opis: 'Zapis elektrycznej czynności serca w kilka minut.',
        icon: 'ekg',
      },
    ],
  },
  {
    nazwa: 'Badania ogólne',
    opis: 'Podstawowe pomiary i badania laboratoryjne.',
    badania: [
      {
        nazwa: 'Pomiar masy ciała',
        link: '/badania-diagnostyczne/pomiar-masy-ciala',
        opis: 'Kontrola masy ciała i wskaźnika BMI.',
        icon: 'waga',
      },
      {
        nazwa: 'Pobranie krwi',
        link: '/badania-diagnostyczne/pobranie-krwi',
        opis: 'Pobranie próbki krwi do badań laboratoryjnych.',
        icon: 'krew',
      },
      {
        nazwa: 'Badanie USG',
        link: '/badania-diagnostyczne/badanie-usg',
        opis: 'Obrazowanie narządów jamy brzusznej falą ultradźwiękową.',
        icon: 'usg',
      },
    ],
  },
];
@Component({
  selector: 'app-badania-diagnostyczne',
  imports: [RouterLink, PageHero, PasekUbezpieczen],
  templateUrl: './badania-diagnostyczne.html',
  styleUrl: './badania-diagnostyczne.scss',
})
export class BadaniaDiagnostyczne implements OnInit {
  protected seo = inject(Seo);

  protected readonly kategorie: Kategoria[] = KATEGORIE;

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Badania diagnostyczne - AmiCare Centrum Medyczne Łódź',
      description:
        'Badania diagnostyczne w Łodzi: diagnostyka bólu brzucha, kolonoskopia, gastroskopia, EKG, USG, Holter i pobranie krwi. AmiCare.',
      path: '/badania-diagnostyczne',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Badania diagnostyczne', sciezka: '/badania-diagnostyczne' },
    ]);
    this.seo.setJsonLd('ld-diagnostyka', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Badania diagnostyczne AmiCare Łódź',
      itemListElement: this.kategorie
        .flatMap((k) => k.badania)
        .map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'MedicalTest',
            name: b.nazwa,
            description: b.opis,
            url: `https://amicare.pl${b.link}`,
          },
        })),
    });
  }
}
