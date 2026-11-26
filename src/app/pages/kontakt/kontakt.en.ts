import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Kontakt } from './kontakt';
import { PageHero } from '../../components/page-hero/page-hero';
import { PlacowkaCard } from '../../components/placowka-card/placowka-card';
import { FormularzKontaktowy } from './components/formularz-kontaktowy/formularz-kontaktowy';
import { PLACOWKI } from '../../models/placowka';
import { PLACOWKI_EN } from '../../i18n/placowki.en';
import { listaPlacowekSchema } from '../../utils/placowka-schema';

@Component({
  selector: 'app-kontakt-en',
  imports: [RouterLink, PageHero, PlacowkaCard, FormularzKontaktowy],
  templateUrl: './kontakt.en.html',
  styleUrl: './kontakt.scss',
})
export class KontaktEn extends Kontakt {
  protected override readonly placowki = PLACOWKI_EN;

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Contact - AmiCare Medical Centre | Łódź, Poland',
      description:
        'AmiCare Łódź: Romanowska 55N and Zgierska 249, phone +48 42 28 90 250. Clinical trials (also Jelenia Góra): +48 786 086 331.',
      path: '/en/contact',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Contact', sciezka: '/en/contact' }]);
    this.seo.setJsonLd(
      'ld-kontakt',
      listaPlacowekSchema(PLACOWKI, 'Locations and contact - AmiCare Medical Centre'),
    );
  }
}
