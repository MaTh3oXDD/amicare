import { Component, computed, inject, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Doctor } from '../../models/doctor';
import { Jezyki } from '../../i18n/lang';
import { nazwaEn } from '../../i18n/zespol.en';

@Component({
  selector: 'app-doctor-card',
  imports: [NgTemplateOutlet, RouterLink],
  template: `
    @if (link()) {
      <a class="card-link" [routerLink]="link()">
        <ng-container *ngTemplateOutlet="tresc" />
      </a>
    } @else {
      <ng-container *ngTemplateOutlet="tresc" />
    }

    <ng-template #tresc>
      <article class="card">
        @if (doctor().photo) {
          <img class="card__photo" [src]="doctor().photo" [alt]="nazwa()" loading="lazy" />
        } @else {
          <div class="card__photo card__photo--empty" aria-hidden="true">
            <span>{{ initials() }}</span>
          </div>
        }
        <div class="card__body">
          <h3>{{ nazwa() }}</h3>
          <p class="card__title">{{ doctor().title }}</p>
          @if (doctor().tylkoBadaniaKliniczne) {
            <p class="card__trials mono">
              {{ en() ? 'Clinical trials only' : 'Tylko badania kliniczne' }}
            </p>
          }
          @if (doctor().bio) {
            <p class="card__bio">{{ doctor().bio }}</p>
          }
        </div>
      </article>
    </ng-template>
  `,
  styles: `
    .card-link {
      display: block;
      height: 100%;
      color: inherit;
      text-decoration: none;

      &:hover .card,
      &:focus-visible .card {
        border-color: var(--c-gold);
      }

      &:hover h3 {
        color: var(--c-teal);
      }
    }

    .card {
      background: #fff;
      border: 1px solid var(--c-line);
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .card__photo {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      object-position: top center;
    }

    .card__photo--empty {
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--c-cream);

      span {
        font-family: var(--font-serif);
        font-size: 3rem;
        color: var(--c-gold);
      }
    }

    .card__body {
      padding: 1.4rem 1.5rem 1.6rem;
    }

    h3 {
      font-size: 1.15rem;
      margin-bottom: 0.3em;
    }

    .card__title {
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--c-teal);
      margin-bottom: 0.7em;
    }

    .card__trials {
      display: inline-block;
      font-size: 0.7rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--c-ink-soft);
      border: 1px solid var(--c-line);
      padding: 0.25em 0.6em;
      margin-bottom: 0.8em;
    }

    .card__bio {
      font-size: 0.9rem;
      margin: 0;
    }
  `,
})
export class DoctorCard {
  readonly doctor = input.required<Doctor>();
  /** Gdy ustawione, cały kafelek prowadzi pod ten adres (profil w zespole). */
  readonly link = input<string | undefined>(undefined);
  private readonly jezyki = inject(Jezyki);
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');
  /** Po angielsku polskie tytuły (lek., dr n. med.) zamieniamy na MD, PhD. */
  protected readonly nazwa = computed(() =>
    this.en() ? nazwaEn(this.doctor().name) : this.doctor().name,
  );

  initials(): string {
    return this.doctor()
      .name.split(' ')
      .filter((w) => /^[A-ZŁŚŻŹĆ]/.test(w))
      .slice(-2)
      .map((w) => w[0])
      .join('');
  }
}
