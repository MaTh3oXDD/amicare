import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-o-nas',
  imports: [RouterLink, PageHero],
  templateUrl: './o-nas.html',
  styleUrl: './o-nas.scss',
})
export class ONas implements OnInit {
  protected seo = inject(Seo);

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'O nas - AmiCare Centrum Medyczne | Badania kliniczne Łódź, Jelenia Góra',
      description:
        'AmiCare - centrum medyczne i ośrodek badań klinicznych w Łodzi i Jeleniej Górze. Poznaj zespół, placówki i zakres opieki, jaką prowadzimy.',
      path: '/o-nas',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'O nas', sciezka: '/o-nas' }]);
  }
}
