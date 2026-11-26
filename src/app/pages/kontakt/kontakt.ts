import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { PlacowkaCard } from '../../components/placowka-card/placowka-card';
import { FormularzKontaktowy } from './components/formularz-kontaktowy/formularz-kontaktowy';
import { PLACOWKI } from '../../models/placowka';
import { listaPlacowekSchema } from '../../utils/placowka-schema';
import { SOCIAL } from '../../config/social';

@Component({
  selector: 'app-kontakt',
  imports: [RouterLink, PageHero, PlacowkaCard, FormularzKontaktowy],
  templateUrl: './kontakt.html',
  styleUrl: './kontakt.scss',
})
export class Kontakt implements OnInit {
  protected seo = inject(Seo);

  protected readonly placowki = PLACOWKI;
  protected readonly social = SOCIAL;

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Kontakt - AmiCare Centrum Medyczne | Łódź, Jelenia Góra',
      description:
        'AmiCare Łódź: Romanowska 55N i Zgierska 249, tel. 42 28 90 250. Badania kliniczne (także Jelenia Góra): 786 086 331.',
      path: '/kontakt',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Kontakt', sciezka: '/kontakt' }]);
    this.seo.setJsonLd(
      'ld-kontakt',
      listaPlacowekSchema(PLACOWKI, 'Placówki i kontakt - AmiCare Centrum Medyczne'),
    );
  }
}
