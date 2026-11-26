import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ZespolDetail } from './zespol-detail';
import { Doctor } from '../../../models/doctor';
import { krotkaSpecjalizacja } from '../../../utils/specjalizacja-tytul';
import { nazwaEn, osobaEn, OSOBY_EN } from '../../../i18n/zespol.en';
import { BIOGRAMY_EN } from '../../../i18n/biogramy.en';

@Component({
  selector: 'app-zespol-detail-en',
  imports: [RouterLink],
  templateUrl: './zespol-detail.en.html',
  styleUrl: './zespol-detail.scss',
})
export class ZespolDetailEn extends ZespolDetail {
  /** Osoba z angielskimi tekstami; `name` zostaje polskie (klucz danych). */
  protected readonly osoba = computed(() => {
    const d = this.doctor();
    return d ? osobaEn(d) : undefined;
  });

  protected readonly nazwa = computed(() => {
    const d = this.doctor();
    return d ? nazwaEn(d.name) : '';
  });

  protected readonly tresc = computed(() => {
    const d = this.doctor();
    return d ? BIOGRAMY_EN[d.name] : undefined;
  });

  protected naglowek(linia: string): boolean {
    return linia.toLowerCase().startsWith('main areas');
  }

  protected override adresListy(): string {
    return '/en/about-us/team';
  }

  protected override ustawSeo(dPl: Doctor): void {
    const d = osobaEn(dPl);
    const nazwa = nazwaEn(d.name);
    /* krotkaSpecjalizacja tnie polskie przedrostki - po angielsku bierzemy
       pierwszy człon tytułu. */
    const specjalizacja = d.title.split(/[,.|]/)[0].trim();
    const tytul = d.titleProfil ?? d.title;
    const sciezka = `/en/about-us/team/${this.slug()}`;

    this.seo.set({
      title: `${nazwa} - ${specjalizacja}, Łódź`,
      description:
        `${nazwa}, ${tytul.charAt(0).toLowerCase() + tytul.slice(1)} - AmiCare Łódź, Romanowska 55N. Bookings: +48 42 28 90 250.`.slice(
          0,
          158,
        ),
      path: sciezka,
      image: d.photo,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'About us', sciezka: '/en/about-us' },
      { nazwa: 'Our team', sciezka: '/en/about-us/team' },
      { nazwa, sciezka },
    ]);
    this.seo.setJsonLd('ld-physician', {
      '@context': 'https://schema.org',
      '@type': 'Physician',
      name: nazwa,
      jobTitle: tytul,
      url: `https://amicare.pl${sciezka}`,
      ...(d.photo ? { image: `https://amicare.pl/${d.photo}` } : {}),
      ...(d.znanyLekarz ? { sameAs: [d.znanyLekarz] } : {}),
      ...(d.bio ? { description: d.bio } : {}),
      worksFor: {
        '@type': 'MedicalOrganization',
        name: 'AmiCare Medical Centre',
        url: 'https://amicare.pl/en',
      },
      telephone: '+48 42 28 90 250',
      medicalSpecialty: OSOBY_EN[dPl.name] ? specjalizacja : krotkaSpecjalizacja(dPl.title),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Ul. Romanowska 55N',
        postalCode: '91-174',
        addressLocality: 'Łódź',
        addressCountry: 'PL',
      },
      availableService: {
        '@type': 'MedicalTherapy',
        name: d.title,
      },
    });
  }
}
