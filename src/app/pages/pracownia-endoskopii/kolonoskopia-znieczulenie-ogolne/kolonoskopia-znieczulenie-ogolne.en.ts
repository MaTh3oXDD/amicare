import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KolonoskopiaZnieczulenieOgolne } from './kolonoskopia-znieczulenie-ogolne';
import { CennikPanel } from '../../../components/cennik-panel/cennik-panel';
import { PageHero } from '../../../components/page-hero/page-hero';
import { schematZabiegu } from '../../../utils/schema-zabieg';

@Component({
  selector: 'app-kolonoskopia-znieczulenie-ogolne-en',
  imports: [RouterLink, PageHero, CennikPanel],
  templateUrl: './kolonoskopia-znieczulenie-ogolne.en.html',
  styleUrl: './kolonoskopia-znieczulenie-ogolne.scss',
})
export class KolonoskopiaZnieczulenieOgolneEn extends KolonoskopiaZnieczulenieOgolne {
  protected override ustawSeo(): void {
    const opis =
      'Colonoscopy under general anaesthesia in Łódź, Poland, with an anaesthetist. Preparation, pre-procedure tests, prices and booking.';
    this.seo.set({
      title: 'Colonoscopy under general anaesthesia - AmiCare Endoscopy Unit Łódź',
      description: opis,
      path: '/en/endoscopy/colonoscopy-under-general-anaesthesia',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' },
      {
        nazwa: 'Colonoscopy under general anaesthesia',
        sciezka: '/en/endoscopy/colonoscopy-under-general-anaesthesia',
      },
    ]);

    this.seo.setJsonLd(
      'ld-zabieg',
      schematZabiegu({
        nazwa: 'Colonoscopy under general anaesthesia',
        opis,
        sciezka: '/en/endoscopy/colonoscopy-under-general-anaesthesia',
        czescCiala: 'large intestine',
        cena: 1100,
        przygotowanie:
          'A low-residue diet, a bowel preparation, an anaesthetic consultation and fasting.',
        en: true,
      }),
    );
  }
}
