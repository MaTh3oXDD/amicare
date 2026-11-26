import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GastroskopiaZAnalgosedacja } from './gastroskopia-z-analgosedacja';
import { CennikPanel } from '../../../components/cennik-panel/cennik-panel';
import { PageHero } from '../../../components/page-hero/page-hero';
import { schematZabiegu } from '../../../utils/schema-zabieg';

@Component({
  selector: 'app-gastroskopia-z-analgosedacja-en',
  imports: [RouterLink, PageHero, CennikPanel],
  templateUrl: './gastroskopia-z-analgosedacja.en.html',
  styleUrl: './gastroskopia-z-analgosedacja.scss',
})
export class GastroskopiaZAnalgosedacjaEn extends GastroskopiaZAnalgosedacja {
  protected override ustawSeo(): void {
    const opis =
      'Gastroscopy under sedation in Łódź, Poland - intravenous sedation, a pain-free test. Preparation, prices and booking.';
    this.seo.set({
      title: 'Gastroscopy under sedation - AmiCare Endoscopy Unit Łódź',
      description: opis,
      path: '/en/endoscopy/gastroscopy-with-sedation',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' },
      { nazwa: 'Gastroscopy under sedation', sciezka: '/en/endoscopy/gastroscopy-with-sedation' },
    ]);

    this.seo.setJsonLd(
      'ld-zabieg',
      schematZabiegu({
        nazwa: 'Gastroscopy under sedation',
        opis,
        sciezka: '/en/endoscopy/gastroscopy-with-sedation',
        czescCiala: 'upper digestive tract',
        cena: 700,
        przygotowanie: 'Fasting before sedation, as instructed when you book.',
        en: true,
      }),
    );
  }
}
