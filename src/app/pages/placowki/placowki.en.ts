import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Placowki } from './placowki';
import { PageHero } from '../../components/page-hero/page-hero';
import { PLACOWKI } from '../../models/placowka';
import { PLACOWKI_EN, TYP_EN } from '../../i18n/placowki.en';
import { listaPlacowekSchema } from '../../utils/placowka-schema';

@Component({
  selector: 'app-placowki-en',
  imports: [RouterLink, PageHero],
  templateUrl: './placowki.en.html',
  styleUrl: './placowki.scss',
})
export class PlacowkiEn extends Placowki {
  protected override readonly placowki = PLACOWKI_EN;
  protected readonly typEn = TYP_EN;

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Locations - AmiCare | Łódź Romanowska, Łódź Zgierska, Jelenia Góra',
      description:
        'Three AmiCare sites: Romanowska 55N and Zgierska 249 in Łódź, and a clinical research site in Jelenia Góra, Poland. Phone +48 42 28 90 250.',
      path: '/en/locations',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Locations', sciezka: '/en/locations' }]);
    this.seo.setJsonLd(
      'ld-placowki',
      listaPlacowekSchema(PLACOWKI, 'AmiCare locations - Łódź and Jelenia Góra'),
    );
  }
}
