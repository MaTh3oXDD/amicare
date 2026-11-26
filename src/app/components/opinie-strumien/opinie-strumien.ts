import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { KategoriaOpinii, Opinia, opinieDla } from '../../models/opinie';
import { opinieDlaEn } from '../../i18n/opinie.en';
import { Jezyki } from '../../i18n/lang';

/** Płaskie tła awatarów - ten sam zestaw, z którego korzysta Google. */
const KOLORY_AWATARA = ['#1a73e8', '#d93025', '#188038', '#e37400', '#9334e6', '#12805c'];

/**
 * Strumień opinii pacjentów obok nagłówka strony.
 *
 * Karta celowo mówi językiem Google - awatar z inicjałem, złote gwiazdki,
 * data, szara groteska - bo wiarygodność opinii bierze się z tego, że widać,
 * skąd pochodzi. Krój i kolory marki AmiCare kończą się na krawędzi karty.
 *
 * Na dużych ekranach karty opadają z góry na dół w oknie o stałej wysokości -
 * nigdy poza nie nie wychodzą, bo okno przycina zawartość. Na wąskich ekranach
 * ruch znika i zostaje zwykła karuzela przesuwana palcem.
 */
@Component({
  selector: 'app-opinie-strumien',
  imports: [NgTemplateOutlet],
  template: `
    @if (lista().length) {
      <aside class="op" [style.--liczba]="lista().length">
        <p class="op__zrodlo">
          @if (samGoogle()) {
            <ng-container [ngTemplateOutlet]="logoG" />
          }
          {{
            en()
              ? samGoogle()
                ? 'Google reviews'
                : 'Patient reviews'
              : samGoogle()
                ? 'Opinie w Google'
                : 'Opinie pacjentów'
          }}
        </p>

        <div class="op__okno">
          <ul class="op__tor">
            @for (o of lista(); track o.autor) {
              <li class="op__karta">
                <ng-container
                  [ngTemplateOutlet]="karta"
                  [ngTemplateOutletContext]="{ $implicit: o }"
                />
              </li>
            }
            <!-- Druga kopia domyka pętlę: tor przesuwa się dokładnie o swoją
                 połowę, więc szew jest niewidoczny. Dla czytnika ekranu to
                 powtórzenie, stąd aria-hidden. -->
            @for (o of lista(); track o.autor) {
              <li class="op__karta" data-kopia aria-hidden="true">
                <ng-container
                  [ngTemplateOutlet]="karta"
                  [ngTemplateOutletContext]="{ $implicit: o }"
                />
              </li>
            }
          </ul>
        </div>
      </aside>
    }

    <ng-template #karta let-o>
      <div class="op__glowa">
        <span class="op__awatar" [style.background]="kolorAwatara(o.autor)" aria-hidden="true">
          {{ inicjal(o.autor) }}
        </span>
        <span class="op__kto">
          <span class="op__nazwa">{{ o.autor }}</span>
          <span class="op__meta">
            @if (o.ocena) {
              <span
                class="op__gwiazdki"
                [attr.aria-label]="
                  (en() ? 'Rated ' : 'Ocena ') + o.ocena + (en() ? ' out of 5' : ' na 5')
                "
              >
                @for (g of gwiazdki(o.ocena); track $index) {
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 17.3 18.2 21l-1.7-7 5.5-4.7-7.2-.6L12 2 9.2 8.7 2 9.3l5.5 4.7-1.7 7z"
                    />
                  </svg>
                }
              </span>
            } @else {
              <span class="op__zweryfikowana">{{
                en() ? 'Verified visit' : 'Wizyta zweryfikowana'
              }}</span>
            }
            @if (o.kiedy) {
              <span class="op__data">{{ o.kiedy }}</span>
            }
          </span>
        </span>

        <!-- Znak serwisu stoi na karcie, a nie tylko nad kolumną, bo opinie
             pochodzą z dwóch miejsc i pacjent musi widzieć, z którego. -->
        @if (o.zrodlo === 'google') {
          <ng-container [ngTemplateOutlet]="logoG" />
        } @else {
          <span class="op__serwis">ZnanyLekarz</span>
        }
      </div>
      <p class="op__tresc">{{ o.tekst }}</p>
      @if (en()) {
        <p class="op__przeklad">Translated from Polish</p>
      }
    </ng-template>

    <ng-template #logoG>
      <svg class="op__g" viewBox="0 0 48 48" aria-label="Google">
        <path
          fill="#4285f4"
          d="M45.1 24.5c0-1.6-.1-3.2-.4-4.7H24v8.9h11.8c-.5 2.7-2.1 5-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.3z"
        />
        <path
          fill="#34a853"
          d="M24 46c6 0 11-2 14.5-5.2l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.6-3.9-12.3-9.1H4.4v5.7C7.9 41 15.4 46 24 46z"
        />
        <path
          fill="#fbbc04"
          d="M11.7 28.3c-.4-1.3-.7-2.7-.7-4.3s.3-3 .7-4.3v-5.7H4.4C2.9 17 2 20.4 2 24s.9 7 2.4 10l7.3-5.7z"
        />
        <path
          fill="#ea4335"
          d="M24 10.6c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 30 2 24 2 15.4 2 7.9 7 4.4 14.3l7.3 5.7c1.7-5.2 6.6-9.4 12.3-9.4z"
        />
      </svg>
    </ng-template>
  `,
  styles: `
    :host {
      display: block;
      --odstep: 0.75rem;
      /* Paleta Google - świadomie poza tokenami AmiCare, bo karta ma wyglądać
         na cytat z zewnątrz, a nie na element naszego systemu. */
      --g-tekst: #202124;
      --g-tresc: #3c4043;
      --g-szary: #70757a;
      --g-linia: #dadce0;
      --g-gwiazdka: #fbbc04;
    }

    .op__przeklad {
      margin: 0.4rem 0 0;
      font-size: 0.72rem;
      color: var(--g-szary);
    }

    .op__zrodlo {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      margin: 0 0 0.7rem;
      font-family: var(--font-body);
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--c-white);
      text-shadow: 0 1px 6px rgba(21, 42, 82, 0.6);
    }

    .op__g {
      width: 1rem;
      height: 1rem;
      flex: 0 0 auto;
    }

    /* Okno o stałej wysokości - to ono trzyma karty w ryzach. Maska wygasza
       górę i dół, żeby karty wpływały i znikały, a nie ucinały się krawędzią. */
    .op__okno {
      height: clamp(17rem, 32vw, 26rem);
      overflow: hidden;
      mask-image: linear-gradient(to bottom, transparent 0, #000 14%, #000 86%, transparent 100%);
    }

    .op__tor {
      display: flex;
      flex-direction: column;
      gap: var(--odstep);
      /* Domyka okres pętli: bez tego przerwa między kopiami jest o pół odstępu
         za mała i co cykl widać przeskok. */
      padding-bottom: var(--odstep);
      margin: 0;
      list-style: none;
      animation: opadanie calc(var(--liczba, 5) * 9s) linear infinite;
    }

    @keyframes opadanie {
      from {
        transform: translate3d(0, -50%, 0);
      }
      to {
        transform: translate3d(0, 0, 0);
      }
    }

    /* Pacjent, który chce doczytać opinię, zatrzymuje ją kursorem. */
    .op__okno:hover .op__tor,
    .op__okno:focus-within .op__tor {
      animation-play-state: paused;
    }

    .op__karta {
      padding: 0.95rem 1rem 1.05rem;
      background: var(--c-white);
      border: 1px solid var(--g-linia);
      border-radius: 8px;
    }

    .op__glowa {
      display: flex;
      align-items: center;
      gap: 0.65rem;
      margin-bottom: 0.7rem;
    }

    .op__awatar {
      flex: 0 0 auto;
      display: grid;
      place-items: center;
      width: 2.1rem;
      height: 2.1rem;
      border-radius: 50%;
      font-family: var(--font-body);
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--c-white);
    }

    .op__kto {
      display: flex;
      flex-direction: column;
      gap: 0.15rem;
      min-width: 0;
    }

    .op__nazwa {
      font-family: var(--font-body);
      font-size: 0.85rem;
      font-weight: 600;
      line-height: 1.2;
      color: var(--g-tekst);
    }

    .op__meta {
      display: flex;
      align-items: center;
      gap: 0.45rem;
    }

    .op__gwiazdki {
      display: inline-flex;
      gap: 1px;
    }

    .op__gwiazdki svg {
      width: 0.82rem;
      height: 0.82rem;
      fill: var(--g-gwiazdka);
    }

    .op__data {
      font-family: var(--font-body);
      font-size: 0.74rem;
      color: var(--g-szary);
    }

    /* Serwis, który nie podał oceny liczbowej - zamiast dorysowywać pięć
       gwiazdek z powietrza, mówimy to, co faktycznie potwierdza. */
    .op__zweryfikowana {
      font-family: var(--font-body);
      font-size: 0.74rem;
      color: var(--g-szary);
    }

    .op__glowa .op__g {
      margin-left: auto;
      align-self: flex-start;
    }

    .op__serwis {
      margin-left: auto;
      align-self: flex-start;
      font-family: var(--font-body);
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.01em;
      color: #1a7bc4;
      white-space: nowrap;
    }

    .op__tresc {
      margin: 0;
      font-family: var(--font-body);
      font-size: 0.85rem;
      line-height: 1.5;
      color: var(--g-tresc);
    }

    /* Wąskie ekrany: ruch znika, zostaje karuzela przesuwana palcem. Kopie
       kart byłyby tu widocznym duplikatem, więc wypadają. */
    /* Wąskie ekrany: ten sam ciągły przesuw, tylko w poziomie. Skokowe
       przewijanie o kartę widać jako szarpnięcie - płynny ruch czyta się
       jak karuzela, a nie jak przeskakujący slajd. */
    @media (max-width: 980px) {
      .op__okno {
        height: auto;
        mask-image: linear-gradient(to right, transparent 0, #000 8%, #000 92%, transparent 100%);
      }

      .op__tor {
        flex-direction: row;
        width: max-content;
        padding-bottom: 0;
        /* Domyka okres pętli w poziomie - odpowiednik padding-bottom z pionu. */
        padding-right: var(--odstep);
        animation-name: przesuw;
        /* To samo tempo co przy opadaniu na desktopie - jedna karta na 9 s. */
        animation-duration: calc(var(--liczba, 5) * 9s);
      }

      .op__karta {
        width: min(19rem, 78vw);
      }
    }

    @keyframes przesuw {
      from {
        transform: translate3d(0, 0, 0);
      }
      to {
        transform: translate3d(-50%, 0, 0);
      }
    }

    /* Bez ruchu opinie muszą dać się przewinąć ręcznie, inaczej pacjent
       zobaczy tylko pierwszą kartę i nie dowie się, że są kolejne. */
    @media (prefers-reduced-motion: reduce) {
      .op__okno {
        height: auto;
        max-height: clamp(17rem, 32vw, 26rem);
        overflow-y: auto;
        mask-image: none;
      }

      .op__tor {
        animation: none;
        transform: none;
        padding-right: 0;
      }

      .op__karta[data-kopia] {
        display: none;
      }
    }

    @media (prefers-reduced-motion: reduce) and (max-width: 980px) {
      .op__okno {
        max-height: none;
        overflow-x: auto;
        overflow-y: hidden;
        scroll-snap-type: x proximity;
        overscroll-behavior-x: contain;
      }

      .op__tor {
        width: auto;
      }

      .op__karta {
        flex: 0 0 auto;
        scroll-snap-align: start;
      }
    }
  `,
})
export class OpinieStrumien {
  readonly kategoria = input.required<KategoriaOpinii>();

  private readonly jezyki = inject(Jezyki);
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');

  protected readonly lista = computed<Opinia[]>(() =>
    this.en() ? opinieDlaEn(this.kategoria()) : opinieDla(this.kategoria()),
  );

  /** Nagłówek kolumny nazywa Google tylko wtedy, gdy wszystko stamtąd pochodzi. */
  protected readonly samGoogle = computed(() => this.lista().every((o) => o.zrodlo === 'google'));

  protected inicjal(autor: string): string {
    return autor.trim().charAt(0).toUpperCase();
  }

  /** Kolor tła awatara wyliczony z nazwy - ten sam autor zawsze dostaje ten sam. */
  protected kolorAwatara(autor: string): string {
    const suma = [...autor].reduce((a, z) => a + z.charCodeAt(0), 0);
    return KOLORY_AWATARA[suma % KOLORY_AWATARA.length];
  }

  protected gwiazdki(ocena: number): number[] {
    return Array.from({ length: Math.round(ocena) });
  }
}
