import { Component } from '@angular/core';
import { RegulaminPlatnosci } from './regulamin-platnosci';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-regulamin-platnosci-en',
  imports: [PageHero],
  templateUrl: './regulamin-platnosci.en.html',
  styleUrl: './regulamin-platnosci.scss',
})
export class RegulaminPlatnosciEn extends RegulaminPlatnosci {
  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Online payment terms - AmiCare Medical Centre Łódź',
      description:
        'Online payment terms and transaction conditions at AmiCare Medical Centre in Łódź, Poland.',
      path: '/en/online-payment-terms',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Payment terms', sciezka: '/en/online-payment-terms' }]);
  }
}
