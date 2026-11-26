import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  effect,
  inject,
  signal,
  viewChild,
  OnInit,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Seo } from '../../services/seo';
import { PLACOWKI } from '../../models/placowka';
import { medicalClinicSchema } from '../../utils/placowka-schema';
import { Aktualnosci } from './components/aktualnosci/aktualnosci';
import { SOCIAL_SAME_AS } from '../../config/social';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Aktualnosci],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  protected seo = inject(Seo);
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);

  /** Wideo w tle hero: tylko w przegladarce, na szerokim ekranie i gdy uzytkownik
      nie prosil o ograniczenie ruchu. Na komorce kilka MB klipow sie nie zwraca. */
  protected readonly wideoTla = signal(false);
  protected readonly wideoGra = signal(false);

  private readonly wideo = viewChild<ElementRef<HTMLVideoElement>>('wideo');

  protected readonly placowki = PLACOWKI;

  protected readonly specjalizacje = [
    { slug: 'gastroenterologia', label: 'Gastroenterologia' },
    { slug: 'chirurgia', label: 'Chirurgia' },
    { slug: 'reumatologia', label: 'Reumatologia' },
    { slug: 'kardiologia', label: 'Kardiologia' },
    { slug: 'psychologia', label: 'Psychologia' },
    { slug: 'dietetyka', label: 'Dietetyka' },
    { slug: 'proktologia', label: 'Proktologia' },
  ];

  constructor() {
    // Zaczepienie przez effect, a nie ngAfterViewInit: przy wejsciu z linku strona
    // przychodzi z serwera i blok @if z wideo powstaje dopiero po hydracji, wiec
    // w ngAfterViewInit referencja byla jeszcze pusta i odtwarzanie nigdy nie ruszalo.
    // Przy przejsciu z podstrony element istnial od razu - stad ta roznica.
    effect((sprzataj) => {
      const element = this.wideo()?.nativeElement;
      if (!element) return;

      this.sprobujGrac(element);

      // Chrome zatrzymuje wyciszone wideo, gdy hero zjedzie z ekranu albo karta pojdzie
      // w tlo, i samo go nie wznawia - film zostaje zamrozony na ostatniej klatce.
      const obserwator = new IntersectionObserver(
        ([wpis]) => {
          if (wpis.isIntersecting) this.sprobujGrac(element);
          else if (!element.paused) element.pause();
        },
        { threshold: 0.1 },
      );
      obserwator.observe(element);

      const przyPowrocie = () => {
        if (document.visibilityState === 'visible') this.sprobujGrac(element);
      };
      document.addEventListener('visibilitychange', przyPowrocie);

      sprzataj(() => {
        obserwator.disconnect();
        document.removeEventListener('visibilitychange', przyPowrocie);
      });
    });
  }

  /**
   * Wyciszenie ustawiamy z kodu, bo atrybut `muted` w szablonie ustawia tylko
   * `defaultMuted`. Element tworzony przez `createElement` - a tak robi to Angular -
   * ma wtedy `muted === false`, wiec Chrome traktuje klip jak dzwiekowy i blokuje
   * autoodtwarzanie bez gestu uzytkownika. Wejscie z podstrony dzialalo tylko dlatego,
   * ze klikniecie w link samo w sobie bylo tym gestem.
   */
  protected sprobujGrac(element: HTMLVideoElement): void {
    element.muted = true;
    if (element.paused) void element.play().catch(() => undefined);
  }

  /** Wolane z `canplay` - domyka przypadek, gdy dane dojda po zaczepieniu efektu. */
  protected gotoweDoGrania(zdarzenie: Event): void {
    this.wideoGra.set(true);
    this.sprobujGrac(zdarzenie.target as HTMLVideoElement);
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const ruchOk = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const szeroko = matchMedia('(min-width: 768px)').matches;
      this.wideoTla.set(ruchOk && szeroko);
    }

    this.ustawSeo();
  }

  /** Nadpisywane w HomeEn - reszta logiki strony jest wspólna. */
  protected ustawSeo(): void {
    this.seo.set({
      title: 'Kolonoskopia i gastroskopia Łódź - AmiCare Centrum Medyczne',
      description:
        'Kolonoskopia, gastroskopia i konsultacje specjalistyczne w Łodzi. Dwie przychodnie: Romanowska 55N i Zgierska 249. Rejestracja: 42 28 90 250.',
      path: '/',
    });
    this.ustawOrganizacje();
  }

  /* Ten sam obiekt organizacji w obu językach - Google ma dostać jeden NAP. */
  protected ustawOrganizacje(): void {
    this.seo.setJsonLd('ld-org', {
      '@context': 'https://schema.org',
      '@type': 'MedicalOrganization',
      name: 'AmiCare Centrum Medyczne',
      alternateName: 'AmiCare Łódź',
      url: 'https://amicare.pl/',
      logo: 'https://amicare.pl/images/slogan.svg',
      image: 'https://amicare.pl/images/centrum-020.webp',
      slogan: 'We help Patients through Science - Pomagamy pacjentom przez naukę',
      telephone: '+48 42 28 90 250',
      email: 'rejestracja@amicare.pl',
      areaServed: [
        { '@type': 'City', name: 'Łódź' },
        { '@type': 'City', name: 'Jelenia Góra' },
      ],
      sameAs: SOCIAL_SAME_AS,
      department: PLACOWKI.map(medicalClinicSchema),
    });
  }
}
