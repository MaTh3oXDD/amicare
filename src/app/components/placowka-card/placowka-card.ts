import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Placowka } from '../../models/placowka';
import { Jezyki } from '../../i18n/lang';
import { TYP_EN } from '../../i18n/placowki.en';

@Component({
  selector: 'app-placowka-card',
  imports: [RouterLink],
  template: `
    <article class="pl">
      <span class="mono pl__typ">{{ en() ? typEn[placowka().typ] : placowka().typ }}</span>
      <h3>{{ placowka().miasto }}</h3>
      @if (placowka().adres) {
        <p class="pl__adres">{{ placowka().adres }}</p>
      }
      @if (placowka().godziny) {
        <p class="mono pl__fact">{{ placowka().godziny }}</p>
      }
      @if (placowka().uwaga) {
        <p class="pl__note">{{ placowka().uwaga }}</p>
      }
      <p class="pl__contact">
        <a href="tel:{{ placowka().telefon.split(' ').join('') }}">{{
          placowka().telefon
        }}</a><br />
        <a href="mailto:{{ placowka().email }}">{{ placowka().email }}</a>
      </p>
      <!-- Link rozciąga się na całą kartę (::after), więc kliknięcie w dowolne
           miejsce prowadzi do placówki. Telefon i mail leżą wyżej w stosie
           i dalej działają jako osobne akcje. -->
      <a
        class="mono pl__more"
        [routerLink]="[en() ? '/en/locations' : '/placowki', placowka().slug]"
        [fragment]="en() ? 'book' : 'zapis'"
        >{{ en() ? 'Book a visit at this location →' : 'Umów wizytę w tej placówce →' }}</a
      >
    </article>
  `,
  styles: `
    .pl {
      position: relative;
      background: #fff;
      border: 1px solid var(--c-mist);
      padding: 2rem 2rem 1.8rem;
      height: 100%;
      display: flex;
      flex-direction: column;
      transition: border-color 0.25s ease;
      cursor: pointer;

      &:hover {
        border-color: var(--c-pine);
      }

      /* obramowanie pokazuje fokus klawiaturą - sam link jest rozciągnięty
         na całą kartę, więc jego własny outline byłby niewidoczny */
      &:has(.pl__more:focus-visible) {
        outline: 2px solid var(--c-pine);
        outline-offset: 2px;
      }
    }

    h3 {
      margin: 0.45em 0 0.35em;
      font-size: 1.55rem;
    }

    .pl__adres {
      font-family: var(--font-mono);
      font-size: 0.82rem;
      color: var(--c-ink);
      margin-bottom: 0.6em;
    }

    .pl__fact {
      color: var(--c-ink-soft);
      margin-bottom: 0.4em;
    }

    .pl__note {
      font-size: 0.82rem;
      font-style: italic;
      margin-bottom: 0.4em;
    }

    .pl__contact {
      margin: auto 0 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--c-mist);
      font-size: 0.95rem;

      /* nad warstwą linku karty - telefon i mail zostają osobnymi akcjami,
         a kliknięcie obok nich prowadzi już do strony placówki */
      a {
        position: relative;
        z-index: 1;
      }
    }

    .pl__more {
      color: var(--c-ink-soft);
      transition: color 0.25s ease;

      /* warstwa klikalna na całej karcie */
      &::after {
        content: '';
        position: absolute;
        inset: 0;
      }

      &:focus-visible {
        outline: none;
      }
    }

    .pl:hover .pl__more {
      color: var(--c-bronze);
    }
  `,
})
export class PlacowkaCard {
  readonly placowka = input.required<Placowka>();
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');
  protected readonly typEn = TYP_EN;
  private readonly jezyki = inject(Jezyki);
}
