import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { PasekUbezpieczen } from '../../components/pasek-ubezpieczen/pasek-ubezpieczen';

/* Badania z własnymi podstronami - kolejność jak w szablonie. */
const BADANIA_ENDOSKOPOWE: { nazwa: string; link: string }[] = [
  { nazwa: 'Gastroskopia', link: '/pracownia-endoskopii/gastroskopia' },
  {
    nazwa: 'Gastroskopia w znieczuleniu analgosedacji',
    link: '/pracownia-endoskopii/gastroskopia-z-analgosedacja',
  },
  {
    nazwa: 'Gastroskopia w znieczuleniu ogólnym',
    link: '/pracownia-endoskopii/gastroskopia-znieczulenie-ogolne',
  },
  { nazwa: 'Kolonoskopia', link: '/pracownia-endoskopii/kolonoskopia' },
  {
    nazwa: 'Kolonoskopia w znieczuleniu analgosedacji',
    link: '/pracownia-endoskopii/kolonoskopia-w-analgosedacji',
  },
  {
    nazwa: 'Kolonoskopia w znieczuleniu ogólnym',
    link: '/pracownia-endoskopii/kolonoskopia-znieczulenie-ogolne',
  },
];

@Component({
  selector: 'app-pracownia-endoskopii',
  imports: [RouterLink, PageHero, PasekUbezpieczen],
  templateUrl: './pracownia-endoskopii.html',
  styleUrl: './pracownia-endoskopii.scss',
})
export class PracowniaEndoskopii implements OnInit {
  protected seo = inject(Seo);

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Pracownia Endoskopii - AmiCare Centrum Medyczne Łódź',
      description:
        'Nowoczesna pracownia endoskopii AmiCare w Łodzi: kolonoskopia i gastroskopia. Wybierz badanie, aby poznać szczegóły, przygotowanie i cennik.',
      path: '/pracownia-endoskopii',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Pracownia endoskopii', sciezka: '/pracownia-endoskopii' },
    ]);
    this.seo.setJsonLd('ld-endoskopia', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Badania endoskopowe AmiCare Łódź',
      itemListElement: BADANIA_ENDOSKOPOWE.map((b, i) => ({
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
