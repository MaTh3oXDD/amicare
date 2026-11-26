import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BadanieDetail } from './badanie-detail';
import { PageHero } from '../../../components/page-hero/page-hero';
import { DiagnostykaEntry } from '../models/diagnostyka-data';
import { DIAGNOSTYKA_EN } from '../../../i18n/diagnostyka.en';
import { LnkPipe } from '../../../i18n/lnk.pipe';

@Component({
  selector: 'app-badanie-detail-en',
  imports: [RouterLink, PageHero, LnkPipe],
  templateUrl: './badanie-detail.en.html',
  styleUrl: './badanie-detail.scss',
})
export class BadanieDetailEn extends BadanieDetail {
  protected override dane(): DiagnostykaEntry[] {
    return DIAGNOSTYKA_EN;
  }

  protected override adresListy(): string {
    return '/en/diagnostic-tests';
  }

  protected override ustawSeo(b: DiagnostykaEntry): void {
    const sciezka = `/en/diagnostic-tests/${b.slug}`;
    this.seo.set({
      title: `${b.nazwa} - Diagnostic tests | AmiCare Medical Centre`,
      description: `${b.nazwa} at AmiCare Łódź. ${b.lead}`.slice(0, 160),
      path: sciezka,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Diagnostic tests', sciezka: '/en/diagnostic-tests' },
      { nazwa: b.nazwa, sciezka },
    ]);
  }
}
