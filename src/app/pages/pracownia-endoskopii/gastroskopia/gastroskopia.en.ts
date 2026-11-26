import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Gastroskopia } from './gastroskopia';
import { CennikPanel } from '../../../components/cennik-panel/cennik-panel';
import { PageHero } from '../../../components/page-hero/page-hero';
import { schematZabiegu } from '../../../utils/schema-zabieg';

@Component({
  selector: 'app-gastroskopia-en',
  imports: [RouterLink, PageHero, CennikPanel],
  templateUrl: './gastroskopia.en.html',
  styleUrl: './gastroskopia.scss',
})
export class GastroskopiaEn extends Gastroskopia {
  protected override ustawSeo(): void {
    const opis =
      'Gastroscopy under local anaesthesia at AmiCare Łódź, Poland - an examination of the upper digestive tract. Preparation, prices and booking.';
    this.seo.set({
      title: 'Gastroscopy - AmiCare Endoscopy Unit Łódź',
      description: opis,
      path: '/en/endoscopy/gastroscopy',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' },
      { nazwa: 'Gastroscopy', sciezka: '/en/endoscopy/gastroscopy' },
    ]);

    this.seo.setJsonLd(
      'ld-zabieg',
      schematZabiegu({
        nazwa: 'Gastroscopy',
        opis,
        sciezka: '/en/endoscopy/gastroscopy',
        czescCiala: 'upper digestive tract',
        cena: 550,
        en: true,
      }),
    );
  }
}
