import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GRUPY_PARTNEROW } from '../../pages/wspolpracujemy/models/partnerzy';
import { Jezyki } from '../../i18n/lang';

/**
 * Pasek logotypów ubezpieczycieli pod listą badań i specjalizacji.
 * Pacjent wybierający badanie zadaje sobie jedno pytanie - ile zapłacę.
 * Pasek odpowiada zanim zdąży je zadać w rejestracji.
 */
@Component({
  selector: 'app-pasek-ubezpieczen',
  imports: [RouterLink],
  template: `
    <section class="ubz" aria-labelledby="ubz-h">
      <div class="container ubz__inner">
        <div class="ubz__naglowek">
          <span class="mono ubz__label">{{
            en() ? 'Paying for your visit' : 'Rozliczenie wizyty'
          }}</span>
          <h2 id="ubz-h">{{ naglowek() }}</h2>
        </div>

        <!-- Taśma przesuwa dwa identyczne zestawy: gdy pierwszy schodzi z ekranu,
             drugi jest dokładnie na jego miejscu, więc pętla nie ma szwu.
             Obrazy ładują się od razu - przy transformacji przeglądarka nie
             uznaje przesuwanego logo za widoczne i przy loading="lazy"
             kafle zostawały puste. Wszystkie dziewięć waży razem 36 kB. -->
        <div
          class="ubz__tasma"
          role="list"
          [attr.aria-label]="
            en() ? 'Insurers and medical providers' : 'Ubezpieczyciele i operatorzy medyczni'
          "
        >
          <div class="ubz__biegnik">
            @for (p of ubezpieczyciele(); track p.nazwa) {
              <span class="ubz__logo" role="listitem">
                <img
                  [src]="p.logo"
                  [alt]="p.nazwa"
                  decoding="async"
                  fetchpriority="low"
                  [width]="p.logoWidth ?? 200"
                  height="80"
                />
              </span>
            }
            @for (p of ubezpieczyciele(); track p.nazwa) {
              <span class="ubz__logo" aria-hidden="true">
                <img
                  [src]="p.logo"
                  alt=""
                  decoding="async"
                  fetchpriority="low"
                  [width]="p.logoWidth ?? 200"
                  height="80"
                />
              </span>
            }
          </div>
        </div>

        <a
          class="ubz__link"
          [routerLink]="en() ? '/en/about-us/partners' : '/o-nas/wspolpracujemy'"
        >
          {{
            en()
              ? 'See the list of insurers and what they cover'
              : 'Zobacz listę ubezpieczycieli i zakres świadczeń'
          }}
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  `,
  styles: `
    .ubz {
      position: relative;
      padding: clamp(2rem, 5vw, 3rem) 0;
      /* Porcelana odcina pasek od białych sekcji nad i pod nim. */
      background: var(--c-porcelain);
      border-top: 1px solid var(--c-mist);
      border-bottom: 1px solid var(--c-mist);
      overflow: hidden;
    }

    .ubz__inner {
      display: flex;
      flex-direction: column;
      gap: 1.4rem;
    }

    .ubz__naglowek h2 {
      margin: 0.3rem 0 0;
      font-size: clamp(1.25rem, 3vw, 1.6rem);
      max-width: 28ch;
    }

    .ubz__label {
      color: var(--c-green-ink);
    }

    /* Logotypy wyłaniają się i znikają zamiast urywać się na krawędzi.
       Dwie nakładki w kolorze tła zamiast mask-image: maska nad animowaną
       taśmą wymusza rasteryzację całej warstwy w każdej klatce. */
    .ubz__tasma {
      position: relative;
      overflow: hidden;

      &::before,
      &::after {
        content: '';
        position: absolute;
        top: 0;
        bottom: 0;
        width: clamp(1.5rem, 6vw, 4rem);
        z-index: 1;
        pointer-events: none;
      }

      &::before {
        left: 0;
        background: linear-gradient(to right, var(--c-porcelain), transparent);
      }

      &::after {
        right: 0;
        background: linear-gradient(to left, var(--c-porcelain), transparent);
      }
    }

    .ubz__biegnik {
      display: flex;
      align-items: center;
      gap: 1rem;
      width: max-content;
      /* własna warstwa: bez niej maska po bokach każe przerysowywać całą
         taśmę w każdej klatce i ruch zaczyna szarpać */
      will-change: transform;
      backface-visibility: hidden;
      animation: przesuw 60s linear infinite;
    }

    /* Zatrzymanie, gdy ktoś chce się przyjrzeć konkretnemu logo.
       Tylko dla myszy: na ekranie dotykowym stan hover zostaje po tapnięciu
       i taśma stoi już do końca wizyty. */
    @media (hover: hover) and (pointer: fine) {
      .ubz:hover .ubz__biegnik {
        animation-play-state: paused;
      }
    }

    .ubz:focus-within .ubz__biegnik {
      animation-play-state: paused;
    }

    @keyframes przesuw {
      from {
        transform: translate3d(0, 0, 0);
      }
      to {
        transform: translate3d(-50%, 0, 0);
      }
    }

    /* Logotypy mają wypalone białe tło, więc każdy dostaje własny kafel -
       bez niego na porcelanie wyglądałyby jak przypadkowe białe prostokąty. */
    .ubz__logo {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: 10.5rem;
      height: 4.5rem;
      padding: 0.75rem 1rem;
      background: var(--c-white);
      border: 1px solid var(--c-mist);

      img {
        max-height: 100%;
        max-width: 100%;
        width: auto;
        height: auto;
        object-fit: contain;
      }
    }

    .ubz__link {
      align-self: flex-start;
      font-family: var(--font-mono);
      font-size: 0.82rem;
      letter-spacing: 0.06em;
      color: var(--c-green-ink);

      &:hover {
        color: var(--c-evergreen);
      }

      /* Klikalny jest cały pasek, nie sam odnośnik - pacjent trafia w logo
         swojego ubezpieczyciela i to wystarczy. */
      &::after {
        content: '';
        position: absolute;
        inset: 0;
      }
    }

    .ubz:hover {
      cursor: pointer;
    }

    .ubz:has(.ubz__link:focus-visible) {
      outline: 3px solid var(--c-bronze);
      outline-offset: -3px;
    }

    .ubz__link:focus-visible {
      outline: none;
    }

    /* Bez animacji taśma zostaje zwykłą listą przewijaną palcem lub kółkiem. */
    @media (prefers-reduced-motion: reduce) {
      .ubz__biegnik {
        animation: none;
      }

      .ubz__tasma {
        overflow-x: auto;

        &::before,
        &::after {
          content: none;
        }
      }
    }
  `,
})
export class PasekUbezpieczen {
  /** Pytanie w nagłówku - inne przy badaniu, inne przy konsultacji. */
  readonly pytanie = input<string>('');
  private readonly jezyki = inject(Jezyki);
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');
  protected readonly naglowek = computed(
    () =>
      this.pytanie() ||
      (this.en()
        ? 'Check whether your insurance covers this test'
        : 'Sprawdź, czy Twoje ubezpieczenie obejmuje to badanie'),
  );

  protected readonly ubezpieczyciele = computed(() =>
    (GRUPY_PARTNEROW.find((g) => g.id === 'ubezpieczyciele')?.partnerzy ?? []).filter(
      (p) => p.logo,
    ),
  );
}
