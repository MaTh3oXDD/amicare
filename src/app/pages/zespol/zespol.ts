import { Component, inject, OnInit } from '@angular/core';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { DoctorCard } from '../../components/doctor-card/doctor-card';
import { Doctor, KADRA, KOORDYNATORZY, LEKARZE, PIELEGNIARKI } from '../../models/doctor';
import { BIOGRAMY } from './models/biogramy';
import { RouterLink } from '@angular/router';
import { slugify } from '../../utils/slug';
import { krotkaSpecjalizacja } from '../../utils/specjalizacja-tytul';

@Component({
  selector: 'app-zespol',
  imports: [PageHero, DoctorCard, RouterLink],
  templateUrl: './zespol.html',
  styleUrl: './zespol.scss',
})
export class Zespol implements OnInit {
  protected seo = inject(Seo);

  protected readonly lekarze = LEKARZE;
  protected readonly kadra = KADRA;
  protected readonly koordynatorzy = KOORDYNATORZY;
  protected readonly pielegniarki = PIELEGNIARKI;

  /** Link do profilu - tylko dla osób z biogramem, reszta nie ma czego pokazać. */
  profilUrl(d: Doctor): string | undefined {
    return BIOGRAMY[d.name] ? `/o-nas/zespol/${slugify(d.name)}` : undefined;
  }

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Zespół - AmiCare Centrum Medyczne Łódź',
      description:
        'Zespół AmiCare w Łodzi: lekarze specjaliści, koordynatorzy badań klinicznych, pielęgniarki i kadra zarządzająca.',
      path: '/o-nas/zespol',
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'O nas', sciezka: '/o-nas' },
      { nazwa: 'Zespół', sciezka: '/o-nas/zespol' },
    ]);
    /* Lista lekarzy z linkami - spina 56 podstron w jedną encję dla Google. */
    this.seo.setJsonLd('ld-zespol', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Zespół AmiCare Centrum Medyczne w Łodzi',
      itemListElement: this.lekarze.map((d, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Physician',
          name: d.name,
          jobTitle: d.title,
          medicalSpecialty: krotkaSpecjalizacja(d.title),
          url: `https://amicare.pl/o-nas/zespol/${slugify(d.name)}`,
          ...(d.photo ? { image: `https://amicare.pl/${d.photo}` } : {}),
          ...(d.znanyLekarz ? { sameAs: [d.znanyLekarz] } : {}),
          worksFor: {
            '@type': 'MedicalOrganization',
            name: 'AmiCare Centrum Medyczne',
            url: 'https://amicare.pl/',
          },
        },
      })),
    });
  }
}
