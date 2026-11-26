import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { KategoriaOpinii } from '../../models/opinie';
import { OpinieStrumien } from '../opinie-strumien/opinie-strumien';
import { Jezyki } from '../../i18n/lang';

@Component({
  selector: 'app-page-hero',
  imports: [RouterLink, OpinieStrumien],
  template: `
    <section class="hero" [class.hero--photo]="photo()">
      @if (photo()) {
        <div
          class="hero__bg"
          [style.background-image]="'url(' + photo() + ')'"
          aria-hidden="true"
        ></div>
      }
      <div class="container" [class.hero__kolumny]="opinie()">
        <div class="hero__text">
          <nav class="hero__crumbs" [attr.aria-label]="en() ? 'Breadcrumbs' : 'Okruszki'">
            <a [routerLink]="en() ? '/en' : '/'">{{
              en() ? 'AmiCare Medical Centre' : 'Amicare Centrum Medyczne'
            }}</a>
            <span aria-hidden="true">/</span>
            <span>{{ title() }}</span>
          </nav>
          <h1>{{ title() }}</h1>

          <!-- Obietnica stoi pod tytułem, bo to na nią pacjent szuka odpowiedzi,
               zanim przeczyta opis badania. Zielona listwa - ten sam sygnał
               marki co przy kafelkach specjalizacji. -->
          @if (obietnica()) {
            <p class="hero__obietnica">{{ obietnica() }}</p>
          }
          @if (lead()) {
            <p class="hero__lead">{{ lead() }}</p>
          }

          <!-- Pytanie o rozliczenie pada, zanim pacjent zacznie czytać opis,
               więc odpowiedź zamyka nagłówek, a nie leży w połowie strony. -->
          @if (ubezpieczenie()) {
            <a
              class="hero__ubz"
              [routerLink]="en() ? '/en/about-us/partners' : '/o-nas/wspolpracujemy'"
            >
              {{ etykietaUbezpieczenia() }}
            </a>
          }
        </div>

        @if (opinie(); as kategoria) {
          <app-opinie-strumien [kategoria]="kategoria" />
        }
      </div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
      background: var(--c-cream);
      border-bottom: 1px solid var(--c-line);
      padding: clamp(2.5rem, 6vw, 4.5rem) 0;
    }

    .hero--photo {
      isolation: isolate;
      overflow: hidden;
      border-bottom-color: transparent;
      display: flex;
      align-items: center;
      min-height: clamp(26rem, 55vw, 38rem);
      padding-top: clamp(3.5rem, 8vw, 6rem);
      padding-bottom: clamp(3.5rem, 8vw, 6rem);
    }

    .hero--photo .container {
      width: 100%;
    }

    /* Nagłówek dzieli się na dwie kolumny dopiero, gdy jest co postawić obok.
       Poniżej 980px strumień opinii schodzi pod pudełko jako karuzela. */
    .hero__kolumny {
      display: grid;
      grid-template-columns: minmax(0, 1fr) min(20rem, 30%);
      gap: clamp(1.5rem, 3vw, 3rem);
      align-items: center;
    }

    @media (max-width: 980px) {
      .hero__kolumny {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .hero__bg {
      position: absolute;
      inset: -8%;
      z-index: -1;
      background-size: cover;
      background-position: center;
      filter: blur(5px);

      &::after {
        content: '';
        position: absolute;
        inset: 0;
        background: linear-gradient(155deg, rgba(21, 42, 82, 0.62), rgba(21, 42, 82, 0.42));
      }
    }

    .hero--photo .hero__text {
      display: inline-block;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(6px);
      padding: clamp(1.5rem, 4vw, 2.5rem);
      border: 2px solid var(--c-navy);
      box-shadow: 0 24px 60px -24px rgba(21, 42, 82, 0.45);
    }

    .hero__crumbs {
      display: flex;
      gap: 0.6rem;
      font-size: 0.8rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--c-ink-soft);
      margin-bottom: 1rem;

      a {
        color: var(--c-gold);
      }
    }

    /* Granat marki i biały tekst: nagłówek bywa położony na zdjęciu, gdzie
       jasny przycisk gubi się w białym pudełku z tytułem. */
    .hero__ubz {
      display: inline-flex;
      align-items: center;
      margin-top: 1.4rem;
      padding: 0.7rem 1.2rem;
      background: var(--c-navy);
      font-family: var(--font-mono);
      font-size: 0.76rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--c-white);
      transition: background 0.2s ease;

      &:hover {
        background: var(--c-steel);
        color: var(--c-white);
      }
    }

    h1 {
      margin-bottom: 0.3em;
    }

    /* Antykwa i wersaliki: okruszki oraz przycisk są już pisane majuskułą
       monospace, więc kolejna taka linia zlewałaby się z nimi w pasek szumu. */
    .hero__obietnica {
      /* Listwa wisi w marginesie, żeby tekst obietnicy stał w tej samej osi
         co tytuł, okruszki i przycisk - inaczej łamie pion całego pudełka. */
      margin: 0 0 0.9rem calc(-0.85rem - 3px);
      padding-left: 0.85rem;
      border-left: 3px solid var(--c-green);
      font-family: var(--font-display);
      font-size: clamp(1.2rem, 2.2vw, 1.5rem);
      line-height: 1.2;
      color: var(--c-green-ink);
    }

    .hero__lead {
      max-width: 62ch;
      font-size: 1.08rem;
      margin: 0;
    }
  `,
})
export class PageHero {
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');
  private readonly jezyki = inject(Jezyki);

  readonly title = input.required<string>();
  readonly lead = input<string>();
  readonly photo = input<string>();

  /** Krótka obietnica pod tytułem, np. 'Endoskopia bez bólu'. */
  readonly obietnica = input<string>();

  /** Kategoria opinii pacjentów pokazywanych obok pudełka z tytułem. */
  readonly opinie = input<KategoriaOpinii>();

  /** Rodzaj świadczenia - decyduje, czy przy tytule staje link o rozliczeniu i co mówi. */
  readonly ubezpieczenie = input<'' | 'badanie' | 'konsultacja' | 'kliniczne'>('');

  protected readonly etykietaUbezpieczenia = computed(() =>
    this.ubezpieczenie() === 'kliniczne'
      ? this.en()
        ? 'Partners and insurers'
        : 'Partnerzy i ubezpieczyciele'
      : this.en()
        ? 'Check what your insurer covers'
        : 'Sprawdź, co zapewnia Ci Twój ubezpieczyciel',
  );
}
