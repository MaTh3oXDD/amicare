import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ONas } from './o-nas';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-o-nas-en',
  imports: [RouterLink, PageHero],
  templateUrl: './o-nas.en.html',
  styleUrl: './o-nas.scss',
})
export class ONasEn extends ONas {
  protected override ustawSeo(): void {
    this.seo.set({
      title: 'About us - AmiCare Medical Centre | Clinical trials in Łódź and Jelenia Góra',
      description:
        'AmiCare - a medical centre and clinical research site in Łódź and Jelenia Góra, Poland. Meet our team, our locations and the care we provide.',
      path: '/en/about-us',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'About us', sciezka: '/en/about-us' }]);
  }
}
