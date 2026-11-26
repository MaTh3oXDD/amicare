import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Home } from './home';
import { PLACOWKI_EN, TYP_EN } from '../../i18n/placowki.en';
import { Aktualnosci } from './components/aktualnosci/aktualnosci';

/* Angielska strona główna: logika (wideo w tle, dane strukturalne) z Home,
   własny szablon z tłumaczeniem. */
@Component({
  selector: 'app-home-en',
  imports: [RouterLink, Aktualnosci],
  templateUrl: './home.en.html',
  styleUrl: './home.scss',
})
export class HomeEn extends Home {
  protected override readonly placowki = PLACOWKI_EN;
  protected readonly typEn = TYP_EN;
  protected override readonly specjalizacje = [
    { slug: 'gastroenterologia', label: 'Gastroenterology' },
    { slug: 'chirurgia', label: 'Surgery' },
    { slug: 'reumatologia', label: 'Rheumatology' },
    { slug: 'kardiologia', label: 'Cardiology' },
    { slug: 'psychologia', label: 'Psychology' },
    { slug: 'dietetyka', label: 'Dietetics' },
    { slug: 'proktologia', label: 'Proctology' },
  ];

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Colonoscopy and gastroscopy in Łódź, Poland - AmiCare Medical Centre',
      description:
        'Colonoscopy, gastroscopy and private specialist consultations in Łódź, Poland. Two clinics: Romanowska 55N and Zgierska 249. Bookings: +48 42 28 90 250.',
      path: '/en',
    });
    this.ustawOrganizacje();
  }
}
