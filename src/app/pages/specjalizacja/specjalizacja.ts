import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { DoctorCard } from '../../components/doctor-card/doctor-card';
import {
  DIETETYCY,
  KADRA,
  KOORDYNATORZY,
  LEKARZE,
  PIELEGNIARKI,
  Doctor,
} from '../../models/doctor';
import { BIOGRAMY } from '../zespol/models/biogramy';
import { slugify } from '../../utils/slug';
import { SPECJALIZACJE, SpecjalizacjaInfo } from './models/specjalizacja-data';
import { CenaPipe } from '../../utils/cena-pipe';
import { PULE_ZDJEC, zdjecieTla } from '../../utils/zdjecie-tla';

function potasuj<T>(tablica: T[]): T[] {
  const wynik = [...tablica];
  for (let i = wynik.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [wynik[i], wynik[j]] = [wynik[j], wynik[i]];
  }
  return wynik;
}

@Component({
  selector: 'app-specjalizacja',
  imports: [RouterLink, PageHero, DoctorCard, CenaPipe],
  templateUrl: './specjalizacja.html',
  styleUrl: './specjalizacja.scss',
})
export class Specjalizacja {
  protected seo = inject(Seo);
  private router = inject(Router);

  readonly slug = input.required<string>();

  protected readonly spec = computed<SpecjalizacjaInfo | undefined>(() =>
    this.lista().find((s) => s.slug === this.slug()),
  );

  /** Zdjęcie w nagłówku - po jednym z puli gabinetów, wg pozycji specjalizacji. */
  protected readonly zdjecie = computed(() =>
    zdjecieTla(
      PULE_ZDJEC.GABINETY,
      SPECJALIZACJE.findIndex((s) => s.slug === this.slug()),
    ),
  );

  protected readonly lekarze = computed<Doctor[]>(() => {
    const s = this.spec();
    if (!s) return [];
    const all = [...LEKARZE, ...DIETETYCY, ...KADRA, ...KOORDYNATORZY];
    const znalezieni = s.lekarze
      .map((name) => all.find((d) => d.name === name) ?? { name, title: '' })
      .filter((d): d is Doctor => !!d);
    return potasuj(znalezieni);
  });

  /** Link do profilu w zespole - tylko dla osób, które mają tam swoją podstronę. */
  protected profilUrl(d: Doctor): string | undefined {
    if (!BIOGRAMY[d.name]) return undefined;
    const wZespole = [...LEKARZE, ...KADRA, ...KOORDYNATORZY, ...PIELEGNIARKI].some(
      (o) => o.name === d.name,
    );
    return wZespole ? `${this.adresZespolu()}/${slugify(d.name)}` : undefined;
  }

  constructor() {
    toObservable(this.spec).subscribe((s) => {
      if (!s) {
        this.router.navigateByUrl(this.adresListy());
        return;
      }
      this.ustawSeo(s);
    });
  }

  /* Wersja angielska nadpisuje dane, adresy i SEO. */
  protected lista(): SpecjalizacjaInfo[] {
    return SPECJALIZACJE;
  }

  protected adresListy(): string {
    return '/konsultacje-specjalistyczne';
  }

  protected adresZespolu(): string {
    return '/o-nas/zespol';
  }

  protected ustawSeo(s: SpecjalizacjaInfo): void {
    this.seo.set({
      title: `${s.nazwa} Łódź - Konsultacje | AmiCare Centrum Medyczne`,
      description: `${s.nazwa} w Łodzi - AmiCare Centrum Medyczne. ${s.opis[0]}`.slice(0, 160),
      path: `/konsultacje-specjalistyczne/${s.slug}`,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Konsultacje specjalistyczne', sciezka: '/konsultacje-specjalistyczne' },
      { nazwa: s.nazwa, sciezka: `/konsultacje-specjalistyczne/${s.slug}` },
    ]);
    this.seo.setJsonLd('ld-specjalizacja', {
      '@context': 'https://schema.org',
      '@type': 'MedicalClinic',
      name: `AmiCare Centrum Medyczne - ${s.nazwa}`,
      medicalSpecialty: s.nazwa,
      areaServed: { '@type': 'City', name: 'Łódź' },
      url: `https://amicare.pl/konsultacje-specjalistyczne/${s.slug}/`,
      telephone: '+48 42 28 90 250',
    });
  }
}
