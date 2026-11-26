import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PLACOWKI } from '../../models/placowka';
import { SOCIAL } from '../../config/social';
import { Jezyki } from '../../i18n/lang';

interface NavLink {
  label: string;
  link: string;
  fragment?: string;
}

interface NavGroup {
  label: string;
  link: string;
  children?: NavLink[];
}

const NAV_PL: NavGroup[] = [
  { label: 'Konsultacje specjalistyczne', link: '/konsultacje-specjalistyczne' },
  { label: 'Pracownia endoskopii', link: '/pracownia-endoskopii' },
  { label: 'Badania diagnostyczne', link: '/badania-diagnostyczne' },
  { label: 'Badania kliniczne', link: '/badania-kliniczne' },
  { label: 'Cennik', link: '/cennik' },
  { label: 'Placówki', link: '/placowki' },
  {
    label: 'O nas',
    link: '/o-nas',
    children: [
      { label: 'O AmiCare', link: '/o-nas' },
      { label: 'Zespół', link: '/o-nas/zespol' },
      { label: 'Współpracujemy', link: '/o-nas/wspolpracujemy' },
      { label: 'Współpraca', link: '/wspolpraca' },
    ],
  },
];

/* Menu angielskie 1:1 z polskim. */
const NAV_EN: NavGroup[] = [
  { label: 'Specialist consultations', link: '/en/specialist-consultations' },
  { label: 'Endoscopy unit', link: '/en/endoscopy' },
  { label: 'Diagnostic tests', link: '/en/diagnostic-tests' },
  { label: 'Clinical trials', link: '/en/clinical-trials' },
  { label: 'Prices', link: '/en/prices' },
  { label: 'Locations', link: '/en/locations' },
  {
    label: 'About us',
    link: '/en/about-us',
    children: [
      { label: 'About AmiCare', link: '/en/about-us' },
      { label: 'Our team', link: '/en/about-us/team' },
      { label: 'Our partners', link: '/en/about-us/partners' },
      { label: 'Work with us', link: '/en/work-with-us' },
    ],
  },
];

const TEKSTY = {
  pl: {
    start: '/',
    brand: 'AmiCare - strona główna',
    logoAlt: 'AmiCare Centrum Medyczne - logo',
    nav: 'Nawigacja główna',
    rozwin: 'Rozwiń',
    cta: 'Umów się',
    ctaLink: '/kontakt',
    placowki: '/placowki',
    nowaKarta: 'otwiera się w nowej karcie',
    na: 'AmiCare na',
    jezyk: 'Wybór języka',
  },
  en: {
    start: '/en',
    brand: 'AmiCare - home page',
    logoAlt: 'AmiCare Medical Centre - logo',
    nav: 'Main navigation',
    rozwin: 'Expand',
    cta: 'Book a visit',
    ctaLink: '/en/contact',
    placowki: '/en/locations',
    nowaKarta: 'opens in a new tab',
    na: 'AmiCare on',
    jezyk: 'Language',
  },
};

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly jezyki = inject(Jezyki);
  protected readonly t = computed(() => TEKSTY[this.jezyki.jezyk()]);
  protected readonly nav = computed(() => (this.jezyki.jezyk() === 'en' ? NAV_EN : NAV_PL));

  /* Flaga prowadzi na tę samą stronę w drugim języku; strona bez tłumaczenia
     odsyła na stronę główną wersji angielskiej. */
  protected readonly linkPl = computed(() => (this.jezyki.sciezka(), this.jezyki.adresW('pl')));
  protected readonly linkEn = computed(() => (this.jezyki.sciezka(), this.jezyki.adresW('en')));

  protected readonly social = [
    { nazwa: 'Facebook', href: SOCIAL.facebook, ikona: 'facebook' },
    { nazwa: 'Instagram', href: SOCIAL.instagram, ikona: 'instagram' },
    { nazwa: 'TikTok', href: SOCIAL.tiktok, ikona: 'tiktok' },
  ] as const;

  /* Miasta w pasku nad menu. Jedna placówka w mieście - link wprost do niej,
     kilka - na listę placówek. */
  private readonly miastaBaza = [...new Set(PLACOWKI.map((p) => p.miasto))].map((miasto) => {
    const wMiescie = PLACOWKI.filter((p) => p.miasto === miasto);
    return { miasto, slug: wMiescie.length === 1 ? wMiescie[0].slug : null };
  });

  protected readonly miasta = computed(() => {
    const baza = this.t().placowki;
    return this.miastaBaza.map((m) => ({
      miasto: m.miasto,
      link: m.slug ? `${baza}/${m.slug}` : baza,
    }));
  });

  protected readonly menuOpen = signal(false);
  protected readonly openGroup = signal<string | null>(null);

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  toggleGroup(label: string): void {
    this.openGroup.update((g) => (g === label ? null : label));
  }

  close(): void {
    this.menuOpen.set(false);
    this.openGroup.set(null);
  }
}
