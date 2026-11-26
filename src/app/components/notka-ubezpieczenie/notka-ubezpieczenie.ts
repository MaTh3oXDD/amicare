import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jezyki } from '../../i18n/lang';

type Wariant = 'badanie' | 'konsultacja' | 'kliniczne' | 'cennik';

/**
 * Jedno zdanie o rozliczeniu, wstawiane zaraz pod pierwszym akapitem opisu.
 * Pacjent czyta o badaniu i w tym samym miejscu dowiaduje się, że nie musi
 * płacić z własnej kieszeni.
 */
@Component({
  selector: 'app-notka-ubezpieczenie',
  imports: [RouterLink],
  template: `
    <p class="notka-ubz">
      {{ tresc() }}
      <a [routerLink]="en() ? '/en/about-us/partners' : '/o-nas/wspolpracujemy'">{{
        etykietaLinku()
      }}</a>
    </p>
  `,
  styles: `
    .notka-ubz {
      margin: 1.4rem 0;
      padding: 0.85rem 0 0.85rem 1.1rem;
      border-left: 2px solid var(--c-green);
      background: var(--c-porcelain);
      font-size: 0.95rem;
      line-height: 1.55;
      color: var(--c-ink-soft);

      a {
        color: var(--c-green-ink);
        text-decoration: underline;
        text-decoration-color: var(--c-mist);
        text-underline-offset: 0.18em;
        white-space: nowrap;

        &:hover {
          color: var(--c-evergreen);
        }
      }
    }
  `,
})
export class NotkaUbezpieczenie {
  readonly wariant = input<Wariant>('badanie');
  private readonly jezyki = inject(Jezyki);
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');

  protected readonly tresc = computed(() => {
    if (this.en()) {
      switch (this.wariant()) {
        case 'konsultacja':
          return 'We also bill consultations to medical insurance policies and subscription plans. Cover depends on your package, so confirm it with your insurer before the visit.';
        case 'cennik':
          return 'The prices below apply to private visits. We also bill consultations, diagnostic tests and endoscopic procedures to insurance policies and medical subscription plans - you then pay nothing or only the difference. Cover depends on your package, so confirm it with your insurer before the visit.';
        case 'kliniczne':
          return 'Taking part in a clinical trial is not billed to insurance - the sponsor pays for visits, tests and medicines. We bill other AmiCare services to insurance policies and subscription plans.';
        default:
          return 'We also bill this test to medical insurance policies and subscription plans. Cover depends on your package, so confirm it with your insurer before the visit.';
      }
    }
    switch (this.wariant()) {
      case 'konsultacja':
        return 'Konsultację rozliczamy również z polisy lub abonamentu medycznego. Zakres zależy od pakietu, więc przed wizytą potwierdź go u swojego ubezpieczyciela.';
      case 'cennik':
        return 'Ceny poniżej dotyczą wizyt prywatnych. Konsultacje, badania diagnostyczne i zabiegi endoskopowe rozliczamy też z polis i abonamentów medycznych - wtedy nie płacisz nic albo dopłacasz różnicę. Zakres zależy od pakietu, więc potwierdź go u swojego ubezpieczyciela przed wizytą.';
      case 'kliniczne':
        // W badaniu klinicznym płaci sponsor, nie ubezpieczyciel - obiecywanie
        // tu refundacji wprowadzałoby pacjenta w błąd.
        return 'Udziału w badaniu klinicznym nie rozlicza się z ubezpieczenia - wizyty, badania i leki opłaca sponsor. Z polis i abonamentów rozliczamy pozostałe świadczenia w AmiCare.';
      default:
        return 'Badanie rozliczamy również z polisy lub abonamentu medycznego. Zakres zależy od pakietu, więc przed wizytą potwierdź go u swojego ubezpieczyciela.';
    }
  });

  protected readonly etykietaLinku = computed(() =>
    this.en()
      ? this.wariant() === 'kliniczne'
        ? 'See our partners →'
        : 'See the list of insurers →'
      : this.wariant() === 'kliniczne'
        ? 'Zobacz listę partnerów →'
        : 'Sprawdź listę ubezpieczycieli →',
  );
}
