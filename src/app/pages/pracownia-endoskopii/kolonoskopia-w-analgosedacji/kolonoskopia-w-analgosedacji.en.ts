import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KolonoskopiaWAnalgosedacji } from './kolonoskopia-w-analgosedacji';
import { CennikPanel } from '../../../components/cennik-panel/cennik-panel';
import { PageHero } from '../../../components/page-hero/page-hero';
import { schematZabiegu } from '../../../utils/schema-zabieg';

@Component({
  selector: 'app-kolonoskopia-w-analgosedacji-en',
  imports: [RouterLink, PageHero, CennikPanel],
  templateUrl: './kolonoskopia-w-analgosedacji.en.html',
  styleUrl: './kolonoskopia-w-analgosedacji.scss',
})
export class KolonoskopiaWAnalgosedacjiEn extends KolonoskopiaWAnalgosedacji {
  protected override ustawSeo(): void {
    const opis =
      'Colonoscopy under sedation in Łódź, Poland - intravenous sedation, a pain-free test. Preparation, prices and booking.';
    this.seo.set({
      title: 'Colonoscopy under sedation - AmiCare Endoscopy Unit Łódź',
      description: opis,
      path: '/en/endoscopy/colonoscopy-with-sedation',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' },
      { nazwa: 'Colonoscopy under sedation', sciezka: '/en/endoscopy/colonoscopy-with-sedation' },
    ]);

    this.seo.setJsonLd(
      'ld-zabieg',
      schematZabiegu({
        nazwa: 'Colonoscopy under sedation',
        opis,
        sciezka: '/en/endoscopy/colonoscopy-with-sedation',
        czescCiala: 'large intestine',
        cena: 800,
        przygotowanie: 'A low-residue diet, a bowel preparation and fasting before sedation.',
        en: true,
      }),
    );
  }
}
