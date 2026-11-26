import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Specjalizacja } from './specjalizacja';
import { PageHero } from '../../components/page-hero/page-hero';
import { DoctorCard } from '../../components/doctor-card/doctor-card';
import { CenaPipe } from '../../utils/cena-pipe';
import { SpecjalizacjaInfo } from './models/specjalizacja-data';
import { SPECJALIZACJE_EN } from '../../i18n/specjalizacje.en';
import { osobaEn } from '../../i18n/zespol.en';
import { LnkPipe } from '../../i18n/lnk.pipe';

@Component({
  selector: 'app-specjalizacja-en',
  imports: [RouterLink, PageHero, DoctorCard, CenaPipe, LnkPipe],
  templateUrl: './specjalizacja.en.html',
  styleUrl: './specjalizacja.scss',
})
export class SpecjalizacjaEn extends Specjalizacja {
  protected readonly lekarzeEn = computed(() => this.lekarze().map(osobaEn));

  protected override lista(): SpecjalizacjaInfo[] {
    return SPECJALIZACJE_EN;
  }

  protected override adresListy(): string {
    return '/en/specialist-consultations';
  }

  protected override adresZespolu(): string {
    return '/en/about-us/team';
  }

  protected override ustawSeo(s: SpecjalizacjaInfo): void {
    const sciezka = `/en/specialist-consultations/${s.slug}`;
    this.seo.set({
      title: `${s.nazwa} in Łódź - Consultations | AmiCare Medical Centre`,
      description: `${s.nazwa} in Łódź, Poland - AmiCare Medical Centre. ${s.opis[0]}`.slice(
        0,
        160,
      ),
      path: sciezka,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Specialist consultations', sciezka: '/en/specialist-consultations' },
      { nazwa: s.nazwa, sciezka },
    ]);
    this.seo.setJsonLd('ld-specjalizacja', {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: `AmiCare Medical Centre - ${s.nazwa}`,
      medicalSpecialty: s.nazwa,
      areaServed: { '@type': 'City', name: 'Łódź' },
      url: `https://amicare.pl${sciezka}`,
      telephone: '+48 42 28 90 250',
    });
  }
}
