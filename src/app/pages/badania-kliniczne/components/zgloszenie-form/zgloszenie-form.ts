import { Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Formularze } from '../../../../services/formularze';
import { BADANIA, Study } from '../../models/study';
import { Jezyki } from '../../../../i18n/lang';
import { LnkPipe } from '../../../../i18n/lnk.pipe';

const TEKSTY = {
  pl: {
    imie: 'Imię i nazwisko*',
    telefon: 'Telefon*',
    opcjonalnie: 'opcjonalnie',
    wiadomosc: 'Wiadomość',
    placeholder: 'Np. pora dnia, o której najłatwiej się z Państwem skontaktować.',
    zgoda:
      'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu kontaktu w sprawie badania klinicznego, zgodnie z',
    polityka: 'Polityką prywatności',
    wysylanie: 'Wysyłanie…',
    wyslij: 'Wyślij zgłoszenie',
    albo: 'albo zadzwoń ·',
    blad: 'Nie udało się wysłać zgłoszenia. Prosimy zadzwonić:',
    ok: 'Zgłoszenie wysłane',
    okTresc:
      'Koordynator badania oddzwoni i przeprowadzi wstępną kwalifikację przez telefon. Jeśli sprawa jest pilna, prosimy dzwonić pod',
  },
  en: {
    imie: 'Full name*',
    telefon: 'Phone*',
    opcjonalnie: 'optional',
    wiadomosc: 'Message',
    placeholder: 'E.g. the time of day when it is easiest to reach you.',
    zgoda:
      'I consent to the processing of my personal data for the purpose of being contacted about the clinical trial, in accordance with the',
    polityka: 'Privacy Policy',
    wysylanie: 'Sending…',
    wyslij: 'Send application',
    albo: 'or call ·',
    blad: 'We could not send your application. Please call:',
    ok: 'Application sent',
    okTresc:
      'The trial coordinator will call you back and do an initial eligibility check by phone. If it is urgent, please call',
  },
};

interface ZgloszenieModel {
  imie: string;
  telefon: string;
  email: string;
  wiadomosc: string;
  zgoda: boolean;
  firma: string;
}

function emptyModel(): ZgloszenieModel {
  return { imie: '', telefon: '', email: '', wiadomosc: '', zgoda: false, firma: '' };
}

@Component({
  selector: 'app-zgloszenie-form',
  imports: [FormsModule, RouterLink, LnkPipe],
  templateUrl: './zgloszenie-form.html',
  styleUrl: './zgloszenie-form.scss',
})
export class ZgloszenieForm {
  readonly study = input.required<Study>();

  protected readonly wyslano = signal(false);
  protected readonly wysylanie = signal(false);
  protected readonly blad = signal(false);
  protected model = emptyModel();

  private readonly formularze = inject(Formularze);
  private readonly jezyki = inject(Jezyki);
  protected readonly t = computed(() => TEKSTY[this.jezyki.jezyk()]);

  protected async wyslij(): Promise<void> {
    const study = this.study();
    const { imie, telefon, email, wiadomosc, zgoda, firma } = this.model;
    const en = this.jezyki.jezyk() === 'en';
    const nazwaPl =
      BADANIA.find((b) => b.slug === study.slug && b.miasto === study.miasto)?.jednostka ??
      study.jednostka;
    if (!imie || !telefon || !zgoda || this.wysylanie()) return;

    this.wysylanie.set(true);
    this.blad.set(false);

    const ok = await this.formularze.wyslij('badanie-kliniczne', {
      imie,
      telefon,
      email,
      /* Rejestracja pracuje po polsku: zgłoszenie z wersji EN dostaje znacznik,
         żeby koordynator oddzwonił po angielsku, a nazwa badania idzie po polsku. */
      wiadomosc: en ? `[Zgłoszenie z angielskiej wersji strony] ${wiadomosc}` : wiadomosc,
      zgoda,
      firma,
      badanie: nazwaPl,
      miasto: study.miasto,
    });

    this.wysylanie.set(false);
    if (ok) {
      this.wyslano.set(true);
      this.model = emptyModel();
    } else {
      this.blad.set(true);
    }
  }
}
