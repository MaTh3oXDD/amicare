import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Kolonoskopia } from './kolonoskopia';
import { CennikPanel } from '../../../components/cennik-panel/cennik-panel';
import { PageHero } from '../../../components/page-hero/page-hero';
import { schematZabiegu } from '../../../utils/schema-zabieg';

@Component({
  selector: 'app-kolonoskopia-en',
  imports: [RouterLink, PageHero, CennikPanel],
  templateUrl: './kolonoskopia.en.html',
  styleUrl: './kolonoskopia.scss',
})
export class KolonoskopiaEn extends Kolonoskopia {
  protected override ustawSeo(): void {
    const opis =
      'Colonoscopy under local anaesthesia at AmiCare Łódź, Poland - an examination of the lower digestive tract. Preparation and booking.';
    this.seo.set({
      title: 'Colonoscopy - AmiCare Endoscopy Unit Łódź',
      description: opis,
      path: '/en/endoscopy/colonoscopy',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' },
      { nazwa: 'Colonoscopy', sciezka: '/en/endoscopy/colonoscopy' },
    ]);

    this.seo.setJsonLd(
      'ld-zabieg',
      schematZabiegu({
        nazwa: 'Colonoscopy',
        opis,
        sciezka: '/en/endoscopy/colonoscopy',
        czescCiala: 'large intestine',
        cena: 650,
        przygotowanie: 'A low-residue diet and a bowel preparation as instructed when you book.',
        en: true,
      }),
    );
  }
}
