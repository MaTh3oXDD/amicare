import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NieZnaleziono } from './nie-znaleziono';
import { PageHero } from '../../components/page-hero/page-hero';

@Component({
  selector: 'app-nie-znaleziono-en',
  imports: [PageHero, RouterLink],
  templateUrl: './nie-znaleziono.en.html',
})
export class NieZnalezionoEn extends NieZnaleziono {
  protected override ustawTytul(): void {
    const tytul = 'Page not found - AmiCare Medical Centre';
    const opis =
      'The page does not exist. AmiCare Medical Centre in Łódź, Poland: endoscopy, specialist consultations, diagnostic tests and clinical trials.';
    this.title.setTitle(tytul);
    this.doc.documentElement.setAttribute('lang', 'en');
    /* Strona błędu nie woła Seo.set, więc bez tego zostałby polski opis z index.html. */
    this.meta.updateTag({ name: 'description', content: opis });
    this.meta.updateTag({ property: 'og:title', content: tytul });
    this.meta.updateTag({ property: 'og:description', content: opis });
    this.meta.updateTag({ property: 'og:locale', content: 'en_GB' });
  }
}
