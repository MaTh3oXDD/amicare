import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PLACOWKI } from '../../models/placowka';
import { PLACOWKI_EN } from '../../i18n/placowki.en';
import { Jezyki } from '../../i18n/lang';

const TEKSTY = {
  pl: {
    telefon: 'telefon',
    slogan: 'We help Patients through Science - Pomagamy pacjentom przez naukę',
    centrum: 'Centrum Medyczne - Łódź',
    badania: 'Badania kliniczne - Łódź, Bełchatów,',
    iod: 'Inspektor Ochrony Danych',
    stopka: 'Stopka',
    linki: [
      { label: 'Placówki', link: '/placowki' },
      { label: 'O nas', link: '/o-nas' },
      { label: 'Badania kliniczne', link: '/badania-kliniczne' },
      { label: 'Cennik', link: '/cennik' },
      { label: 'Współpracujemy', link: '/o-nas/wspolpracujemy' },
      { label: 'Współpraca', link: '/wspolpraca' },
      { label: 'Kontakt', link: '/kontakt' },
      { label: 'Regulamin płatności online', link: '/regulamin-platnosci' },
      { label: 'Polityka prywatności, cookies i RODO', link: '/polityka-prywatnosci' },
    ],
  },
  en: {
    telefon: 'phone',
    slogan: 'We help Patients through Science',
    centrum: 'Medical Centre - Łódź',
    badania: 'Clinical trials - Łódź, Bełchatów,',
    iod: 'Data Protection Officer',
    stopka: 'Footer',
    linki: [
      { label: 'Locations', link: '/en/locations' },
      { label: 'About us', link: '/en/about-us' },
      { label: 'Clinical trials', link: '/en/clinical-trials' },
      { label: 'Prices', link: '/en/prices' },
      { label: 'Our partners', link: '/en/about-us/partners' },
      { label: 'Work with us', link: '/en/work-with-us' },
      { label: 'Contact', link: '/en/contact' },
      { label: 'Online payment terms', link: '/en/online-payment-terms' },
      { label: 'Privacy policy, cookies and GDPR', link: '/en/privacy-policy' },
    ],
  },
};

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly jezyki = inject(Jezyki);
  protected readonly t = computed(() => TEKSTY[this.jezyki.jezyk()]);

  private readonly lista = computed(() => (this.jezyki.jezyk() === 'en' ? PLACOWKI_EN : PLACOWKI));
  protected readonly centra = computed(() =>
    this.lista().filter((p) => p.typ === 'Centrum Medyczne'),
  );
  protected readonly osrodki = computed(() =>
    this.lista().filter((p) => p.typ === 'Ośrodek Badań Klinicznych'),
  );
  protected readonly rok = new Date().getFullYear();
}
