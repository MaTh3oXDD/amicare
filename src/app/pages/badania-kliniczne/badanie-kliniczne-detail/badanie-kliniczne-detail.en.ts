import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadanieKliniczneDetail } from './badanie-kliniczne-detail';
import { PageHero } from '../../../components/page-hero/page-hero';
import { ZgloszenieForm } from '../components/zgloszenie-form/zgloszenie-form';
import { NotkaUbezpieczenie } from '../../../components/notka-ubezpieczenie/notka-ubezpieczenie';
import { Study } from '../models/study';
import { BADANIA_EN } from '../../../i18n/badania-kliniczne.en';

@Component({
  selector: 'app-badanie-kliniczne-detail-en',
  imports: [NotkaUbezpieczenie, RouterLink, PageHero, ZgloszenieForm],
  templateUrl: './badanie-kliniczne-detail.en.html',
  styleUrl: './badanie-kliniczne-detail.scss',
})
export class BadanieKliniczneDetailEn extends BadanieKliniczneDetail {
  protected override dane(): Study[] {
    return BADANIA_EN;
  }

  protected override adresListy(): string {
    return '/en/clinical-trials';
  }

  protected override ustawSeo(b: Study): void {
    const sciezka = `/en/clinical-trials/${b.slug}`;
    this.seo.set({
      title: `${b.jednostka} - clinical trial | AmiCare ${b.miasto}`,
      description: (
        b.lead ?? `Clinical trial: ${b.jednostka}. AmiCare site in ${b.miasto}, Poland.`
      ).slice(0, 160),
      path: sciezka,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Clinical trials', sciezka: '/en/clinical-trials' },
      { nazwa: b.jednostka, sciezka },
    ]);
  }
}
