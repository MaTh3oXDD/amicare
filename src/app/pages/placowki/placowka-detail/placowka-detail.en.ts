import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlacowkaDetail } from './placowka-detail';
import { FormularzKontaktowy } from '../../kontakt/components/formularz-kontaktowy/formularz-kontaktowy';
import { PLACOWKI, Placowka } from '../../../models/placowka';
import { PLACOWKI_EN, TYP_EN } from '../../../i18n/placowki.en';
import { medicalClinicSchema } from '../../../utils/placowka-schema';
import { BADANIA_EN } from '../../../i18n/badania-kliniczne.en';

@Component({
  selector: 'app-placowka-detail-en',
  imports: [RouterLink, FormularzKontaktowy],
  templateUrl: './placowka-detail.en.html',
  styleUrl: './placowka-detail.scss',
})
export class PlacowkaDetailEn extends PlacowkaDetail {
  protected readonly typEn = TYP_EN;

  protected readonly badaniaEn = computed(() => {
    const p = this.placowka();
    return p ? BADANIA_EN.filter((b) => b.miasto === p.miasto) : [];
  });

  protected override lista(): Placowka[] {
    return PLACOWKI_EN;
  }

  protected override adresListy(): string {
    return '/en/locations';
  }

  protected override ustawSeo(p: Placowka): void {
    const ulica = p.adres ? p.adres.split(',')[0].replace(/^Ul\. /, '') : '';
    this.seo.set({
      title: `${p.nazwa} - ${p.miasto}${ulica ? ', ' + ulica : ''} | AmiCare`,
      description: `${TYP_EN[p.typ]} AmiCare in ${p.miasto}, Poland. ${p.adres ?? ''} ${p.godziny ?? ''} Phone: ${p.telefon}, email: ${p.email}.`,
      path: `/en/locations/${p.slug}`,
      image: p.zdjecie,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Locations', sciezka: '/en/locations' },
      { nazwa: `${p.nazwa} - ${p.miasto}`, sciezka: `/en/locations/${p.slug}` },
    ]);
    /* Schemat z polskiego rekordu: NAP i godziny muszą być identyczne w obu językach. */
    const pl = PLACOWKI.find((x) => x.slug === p.slug) ?? p;
    this.seo.setJsonLd('ld-placowka', {
      '@context': 'https://schema.org',
      ...medicalClinicSchema(pl),
    });
  }
}
