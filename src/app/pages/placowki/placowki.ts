import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PageHero } from '../../components/page-hero/page-hero';
import { PLACOWKI } from '../../models/placowka';
import { listaPlacowekSchema } from '../../utils/placowka-schema';

@Component({
  selector: 'app-placowki',
  imports: [RouterLink, PageHero],
  templateUrl: './placowki.html',
  styleUrl: './placowki.scss',
})
export class Placowki implements OnInit {
  protected seo = inject(Seo);

  protected readonly placowki = PLACOWKI;
  private readonly openSlugs = signal<ReadonlySet<string>>(new Set());

  protected isOpen(slug: string): boolean {
    return this.openSlugs().has(slug);
  }

  protected toggle(slug: string): void {
    this.openSlugs.update((open) => {
      const next = new Set(open);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });
  }

  ngOnInit(): void {
    this.ustawSeo();
  }

  protected ustawSeo(): void {
    this.seo.set({
      title: 'Placówki - AmiCare | Łódź Romanowska, Łódź Zgierska, Jelenia Góra',
      description:
        'Trzy placówki AmiCare: Łódź Romanowska 55N, Łódź Zgierska 249 i Ośrodek Badań Klinicznych w Jeleniej Górze. Tel. 42 28 90 250.',
      path: '/placowki',
    });

    this.seo.setBreadcrumbs([{ nazwa: 'Placówki', sciezka: '/placowki' }]);
    this.seo.setJsonLd(
      'ld-placowki',
      listaPlacowekSchema(PLACOWKI, 'Placówki AmiCare - Łódź i Jelenia Góra'),
    );
  }
}
