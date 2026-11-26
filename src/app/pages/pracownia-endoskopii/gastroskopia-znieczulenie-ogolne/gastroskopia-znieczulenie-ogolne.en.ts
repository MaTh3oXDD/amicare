import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GastroskopiaZnieczulenieOgolne } from './gastroskopia-znieczulenie-ogolne';
import { CennikPanel } from '../../../components/cennik-panel/cennik-panel';
import { PageHero } from '../../../components/page-hero/page-hero';
import { schematZabiegu } from '../../../utils/schema-zabieg';

@Component({
  selector: 'app-gastroskopia-znieczulenie-ogolne-en',
  imports: [RouterLink, PageHero, CennikPanel],
  templateUrl: './gastroskopia-znieczulenie-ogolne.en.html',
  styleUrl: './gastroskopia-znieczulenie-ogolne.scss',
})
export class GastroskopiaZnieczulenieOgolneEn extends GastroskopiaZnieczulenieOgolne {
  protected override ustawSeo(): void {
    const opis =
      'Gastroscopy under general anaesthesia in Łódź, Poland, with an anaesthetist. Preparation, pre-procedure tests, prices and booking.';
    this.seo.set({
      title: 'Gastroscopy under general anaesthesia - AmiCare Endoscopy Unit Łódź',
      description: opis,
      path: '/en/endoscopy/gastroscopy-under-general-anaesthesia',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Endoscopy unit', sciezka: '/en/endoscopy' },
      {
        nazwa: 'Gastroscopy under general anaesthesia',
        sciezka: '/en/endoscopy/gastroscopy-under-general-anaesthesia',
      },
    ]);

    this.seo.setJsonLd(
      'ld-zabieg',
      schematZabiegu({
        nazwa: 'Gastroscopy under general anaesthesia',
        opis,
        sciezka: '/en/endoscopy/gastroscopy-under-general-anaesthesia',
        czescCiala: 'upper digestive tract',
        cena: 1000,
        przygotowanie: 'An anaesthetic consultation and fasting before the procedure.',
        en: true,
      }),
    );
  }
}
