import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { cennikDla, CennikGrupa, CennikWiersz } from '../../pages/cennik/models/cennik-data';
import { czystaSciezka, Jezyki, wersjeJezykowe } from '../../i18n/lang';
import { LnkPipe } from '../../i18n/lnk.pipe';
import { CenaPipe } from '../../utils/cena-pipe';

@Component({
  selector: 'app-cennik-panel',
  imports: [RouterLink, CenaPipe, LnkPipe],
  templateUrl: './cennik-panel.html',
  styleUrl: './cennik-panel.scss',
})
export class CennikPanel {
  private readonly router = inject(Router);

  private readonly jezyki = inject(Jezyki);
  protected readonly en = computed(() => this.jezyki.jezyk() === 'en');

  /** Polski adres bieżącej podstrony - po nim rozpoznajemy, który wariant badania czyta
      pacjent. Na stronie /en/... bierzemy jej polski odpowiednik, bo linki w cenniku są polskie. */
  private readonly sciezka = (() => {
    const tu = czystaSciezka(this.router.url);
    return wersjeJezykowe(tu)?.pl ?? tu;
  })();

  /** Grupa cenowa, do której należy to badanie (np. wszystkie warianty gastroskopii). */
  protected readonly grupa = computed<CennikGrupa | undefined>(() =>
    cennikDla(this.jezyki.jezyk())
      .flatMap((s) => s.grupy)
      .find((g) => g.link === this.sciezka || g.wiersze.some((w) => w.link === this.sciezka)),
  );

  protected biezacy(link?: string): boolean {
    return link === this.sciezka;
  }

  /* Weekend zawsze zajmuje ten sam slot: albo kwotę, albo słowo "niedostępne".
     Powtórzona cena zamiast "tyle samo" - dwie liczby obok siebie mówią to samo
     szybciej i nie zmuszają do przeskoku między liczbą a zdaniem. */
  protected weekend(w: CennikWiersz): { tekst: string; dostepne: boolean } {
    if (w.cenaWeekend === 'n/d')
      return { tekst: this.en() ? 'not available' : 'niedostępne', dostepne: false };
    return { tekst: w.cenaWeekend ?? w.cena, dostepne: true };
  }
}
