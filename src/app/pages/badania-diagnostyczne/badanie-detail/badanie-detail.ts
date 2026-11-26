import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { Seo } from '../../../services/seo';
import { PageHero } from '../../../components/page-hero/page-hero';
import { DIAGNOSTYKA, DiagnostykaEntry } from '../models/diagnostyka-data';
import { PULE_ZDJEC, zdjecieTla } from '../../../utils/zdjecie-tla';

@Component({
  selector: 'app-badanie-detail',
  imports: [RouterLink, PageHero],
  templateUrl: './badanie-detail.html',
  styleUrl: './badanie-detail.scss',
})
export class BadanieDetail {
  protected seo = inject(Seo);
  private router = inject(Router);

  readonly slug = input.required<string>();

  protected readonly badanie = computed<DiagnostykaEntry | undefined>(() =>
    this.dane().find((b) => b.slug === this.slug()),
  );

  protected readonly tresc = computed(
    () => this.badanie()?.bloki.filter((b) => b.typ !== 'cena' && b.typ !== 'linki') ?? [],
  );

  /** Indeks pierwszego akapitu - po nim wchodzi notka o rozliczeniu.
      Nie każde badanie zaczyna opis akapitem, część otwiera listą lub nagłówkiem. */
  /** Zdjęcie w nagłówku - po jednym z puli pracowni, wg pozycji badania. */
  protected readonly zdjecie = computed(() =>
    zdjecieTla(
      PULE_ZDJEC.DIAGNOSTYKA,
      DIAGNOSTYKA.findIndex((b) => b.slug === this.slug()),
    ),
  );

  protected readonly indeksPierwszegoAkapitu = computed(() =>
    this.tresc().findIndex((blok) => blok.typ === 'p'),
  );

  protected readonly cena = computed(() =>
    this.badanie()?.bloki.find((b): b is Extract<typeof b, { typ: 'cena' }> => b.typ === 'cena'),
  );

  protected readonly linki = computed(() =>
    this.badanie()?.bloki.find((b): b is Extract<typeof b, { typ: 'linki' }> => b.typ === 'linki'),
  );

  constructor() {
    toObservable(this.badanie).subscribe((b) => {
      if (!b) {
        this.router.navigateByUrl(this.adresListy());
        return;
      }
      this.ustawSeo(b);
    });
  }

  /* Wersja angielska nadpisuje dane, adres listy i SEO. */
  protected dane(): DiagnostykaEntry[] {
    return DIAGNOSTYKA;
  }

  protected adresListy(): string {
    return '/badania-diagnostyczne';
  }

  protected ustawSeo(b: DiagnostykaEntry): void {
    this.seo.set({
      title: `${b.nazwa} - Badania diagnostyczne | AmiCare Centrum Medyczne`,
      description: `${b.nazwa} w AmiCare Łódź. ${b.lead}`.slice(0, 160),
      path: `/badania-diagnostyczne/${b.slug}`,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Badania diagnostyczne', sciezka: '/badania-diagnostyczne' },
      { nazwa: b.nazwa, sciezka: `/badania-diagnostyczne/${b.slug}` },
    ]);
  }
}
