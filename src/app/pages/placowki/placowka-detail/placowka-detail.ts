import { Component, computed, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { toObservable } from '@angular/core/rxjs-interop';
import { Seo } from '../../../services/seo';
import { PLACOWKI, Placowka } from '../../../models/placowka';
import { BADANIA, Study } from '../../badania-kliniczne/models/study';
import { FormularzKontaktowy } from '../../kontakt/components/formularz-kontaktowy/formularz-kontaktowy';
import { medicalClinicSchema } from '../../../utils/placowka-schema';

@Component({
  selector: 'app-placowka-detail',
  imports: [RouterLink, FormularzKontaktowy],
  templateUrl: './placowka-detail.html',
  styleUrl: './placowka-detail.scss',
})
export class PlacowkaDetail {
  protected seo = inject(Seo);
  private router = inject(Router);

  readonly slug = input.required<string>();

  protected readonly placowka = computed<Placowka | undefined>(() =>
    this.lista().find((p) => p.slug === this.slug()),
  );

  protected readonly inne = computed(() => this.lista().filter((p) => p.slug !== this.slug()));

  protected readonly badania = computed<Study[]>(() => {
    const p = this.placowka();
    return p ? BADANIA.filter((b) => b.miasto === p.miasto) : [];
  });

  constructor() {
    toObservable(this.placowka).subscribe((p) => {
      if (!p) {
        this.router.navigateByUrl(this.adresListy());
        return;
      }
      this.ustawSeo(p);
    });
  }

  /* Wersja angielska nadpisuje źródło danych, adres listy i SEO. */
  protected lista(): Placowka[] {
    return PLACOWKI;
  }

  protected adresListy(): string {
    return '/placowki';
  }

  protected ustawSeo(p: Placowka): void {
    this.seo.set({
      title:
        p.miasto === 'Łódź'
          ? `${p.nazwa} Łódź - ${p.adres ? p.adres.split(',')[0] : p.typ} | AmiCare`
          : `${p.nazwa} - ${p.miasto}${p.adres ? ', ' + p.adres.split(',')[0] : ''} | AmiCare`,
      description: `${p.typ} AmiCare w ${p.miasto}. ${p.adres ?? ''} ${p.godziny ?? ''} Telefon: ${p.telefon}, email: ${p.email}.`,
      path: `/placowki/${p.slug}`,
      image: p.zdjecie,
    });

    this.seo.setBreadcrumbs([
      { nazwa: 'Placówki', sciezka: '/placowki' },
      { nazwa: `${p.nazwa} - ${p.miasto}`, sciezka: `/placowki/${p.slug}` },
    ]);
    this.seo.setJsonLd('ld-placowka', {
      '@context': 'https://schema.org',
      ...medicalClinicSchema(p),
    });
  }
}
