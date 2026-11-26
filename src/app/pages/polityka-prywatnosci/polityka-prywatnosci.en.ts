import { Component } from '@angular/core';
import { PolitykaPrywatnosci } from './polityka-prywatnosci';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-polityka-prywatnosci-en',
  imports: [PageHero],
  templateUrl: './polityka-prywatnosci.en.html',
  styleUrl: './polityka-prywatnosci.scss',
})
export class PolitykaPrywatnosciEn extends PolitykaPrywatnosci {
  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Privacy policy and GDPR - AmiCare Medical Centre Łódź',
      description:
        'Privacy policy, personal data protection and GDPR information at AmiCare Medical Centre in Łódź, Poland.',
      path: '/en/privacy-policy',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Privacy policy', sciezka: '/en/privacy-policy' }]);
  }
}
