import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Zespol } from './zespol';
import { PageHero } from '../../components/page-hero/page-hero';
import { DoctorCard } from '../../components/doctor-card/doctor-card';
import { Doctor, KADRA, KOORDYNATORZY, LEKARZE, PIELEGNIARKI } from '../../models/doctor';
import { BIOGRAMY } from './models/biogramy';
import { slugify } from '../../utils/slug';
import { nazwaEn, osobaEn } from '../../i18n/zespol.en';

@Component({
  selector: 'app-zespol-en',
  imports: [PageHero, DoctorCard, RouterLink],
  templateUrl: './zespol.en.html',
  styleUrl: './zespol.scss',
})
export class ZespolEn extends Zespol {
  protected override readonly lekarze = LEKARZE.map(osobaEn);
  protected override readonly kadra = KADRA.map(osobaEn);
  protected override readonly koordynatorzy = KOORDYNATORZY.map(osobaEn);
  protected override readonly pielegniarki = PIELEGNIARKI.map(osobaEn);
  protected readonly nazwaEn = nazwaEn;

  override profilUrl(d: Doctor): string | undefined {
    return BIOGRAMY[d.name] ? `/en/about-us/team/${slugify(d.name)}` : undefined;
  }

  protected override ustawSeo(): void {
    this.seo.set({
      title: 'Our team - AmiCare Medical Centre Łódź',
      description:
        'The AmiCare team in Łódź, Poland: specialist doctors, clinical trial coordinators, nurses and management.',
      path: '/en/about-us/team',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'About us', sciezka: '/en/about-us' },
      { nazwa: 'Our team', sciezka: '/en/about-us/team' },
    ]);
    this.seo.setJsonLd('ld-zespol', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'The team of AmiCare Medical Centre in Łódź',
      itemListElement: this.lekarze.map((d, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Physician',
          name: nazwaEn(d.name),
          jobTitle: d.title,
          url: `https://amicare.pl/en/about-us/team/${slugify(d.name)}`,
          ...(d.photo ? { image: `https://amicare.pl/${d.photo}` } : {}),
          ...(d.znanyLekarz ? { sameAs: [d.znanyLekarz] } : {}),
          worksFor: {
            '@type': 'MedicalOrganization',
            name: 'AmiCare Medical Centre',
            url: 'https://amicare.pl/en',
          },
        },
      })),
    });
  }
}
