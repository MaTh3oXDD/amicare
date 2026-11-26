import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-nie-znaleziono',
  imports: [PageHero, RouterLink],
  templateUrl: './nie-znaleziono.html',
})
export class NieZnaleziono implements OnInit {
  protected title = inject(Title);
  protected meta = inject(Meta);
  protected doc = inject(DOCUMENT);

  ngOnInit(): void {
    this.ustawTytul();
    /* Strona błędu nie ma pary językowej - stare hreflang z poprzedniej strony musi zniknąć. */
    this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
    /* Bez noindex Google potrafi zaindeksować stronę błędu jako zwykłą podstronę. */
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
  }

  protected ustawTytul(): void {
    this.title.setTitle('Strona nie została znaleziona - AmiCare Centrum Medyczne');
    this.doc.documentElement.setAttribute('lang', 'pl');
  }
}
