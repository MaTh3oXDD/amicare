import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Formularze } from '../../../../services/formularze';
import { Jezyki } from '../../../../i18n/lang';
import { LnkPipe } from '../../../../i18n/lnk.pipe';

const TEKSTY = {
  pl: {
    doRejestracji: 'Wiadomość trafi do rejestracji:',
    imie: 'Imię i nazwisko*',
    email: 'Adres email*',
    temat: 'Prosimy o podanie tematu kontaktu*',
    wybierz: '-Proszę wybrać opcję-',
    tresc: 'Treść wiadomości*',
    zgodaPrzed:
      'Wyrażam zgodę na przetwarzanie moich danych osobowych w celach i zakresie zgodnymi z realizacją odpowiedzi na zadane zapytanie, opisanej w',
    polityka: 'Polityce prywatności',
    zgodaPo: '. Wiem, że zgodę tą mogę w każdej chwili wycofać.',
    wymagane: 'Prosimy o wypełnienie pól oznaczonych *',
    wysylanie: 'Wysyłanie…',
    wyslij: 'Wyślij',
    ok: 'Dziękujemy za wiadomość - odpowiemy najszybciej, jak to możliwe.',
    blad: 'Nie udało się wysłać wiadomości. Prosimy spróbować ponownie lub napisać na',
    tematy: {
      pacjent: 'Jestem pacjentką/em i mam pytanie',
      lekarz: 'Jestem lekarzem interesuje mnie współpraca',
      wspolpraca: 'Interesuje mnie współpraca',
      opinia: 'Przesyłam moją opinię',
      'badania-kliniczne': 'Proszę o więcej informacji na temat badań klinicznych',
      wizyta: 'Umówienie wizyty',
    } as Partial<Record<string, string>>,
  },
  en: {
    doRejestracji: 'Your message will go to the reception desk:',
    imie: 'Full name*',
    email: 'Email address*',
    temat: 'Subject*',
    wybierz: '-Please choose an option-',
    tresc: 'Message*',
    zgodaPrzed:
      'I consent to the processing of my personal data for the purpose of answering my enquiry, as described in the',
    polityka: 'Privacy Policy',
    zgodaPo: '. I know I can withdraw this consent at any time.',
    wymagane: 'Fields marked * are required',
    wysylanie: 'Sending…',
    wyslij: 'Send',
    ok: 'Thank you for your message. We will reply as soon as we can.',
    blad: 'We could not send your message. Please try again or write to',
    tematy: {
      pacjent: 'I am a patient and have a question',
      lekarz: 'I am a doctor interested in working with you',
      wspolpraca: 'I am interested in a partnership',
      opinia: 'I would like to share feedback',
      'badania-kliniczne': 'I would like more information about clinical trials',
      wizyta: 'Booking a visit',
    } as Partial<Record<string, string>>,
  },
};

@Component({
  selector: 'app-formularz-kontaktowy',
  imports: [FormsModule, RouterLink, LnkPipe],
  templateUrl: './formularz-kontaktowy.html',
  styleUrl: './formularz-kontaktowy.scss',
})
export class FormularzKontaktowy implements OnInit {
  // Klucz decyduje o adresie odbiorcy po stronie backendu - etykietę można zmieniać dowolnie.
  // Klucze muszą się zgadzać z TEMATY_KONTAKT w server/server.js
  protected readonly tematy = [
    { klucz: 'pacjent', etykieta: 'Jestem pacjentką/em i mam pytanie' },
    { klucz: 'lekarz', etykieta: 'Jestem lekarzem interesuje mnie współpraca' },
    { klucz: 'wspolpraca', etykieta: 'Interesuje mnie współpraca' },
    { klucz: 'opinia', etykieta: 'Przesyłam moją opinię' },
    {
      klucz: 'badania-kliniczne',
      etykieta: 'Proszę o więcej informacji na temat badań klinicznych',
    },
    { klucz: 'wizyta', etykieta: 'Umówienie wizyty' },
  ];

  private readonly formularze = inject(Formularze);
  private readonly jezyki = inject(Jezyki);
  protected readonly t = computed(() => TEKSTY[this.jezyki.jezyk()]);

  /** Temat zaznaczony z góry - formularz na stronie placówki startuje od „Umówienie wizyty". */
  readonly temat = input<string>('');

  /** Nazwa placówki, z której wysłano wiadomość. Trafia do maila jako osobne pole. */
  readonly placowka = input<string>('');

  protected readonly wyslano = signal(false);
  protected readonly wysylanie = signal(false);
  protected readonly blad = signal(false);

  protected model = {
    imie: '',
    email: '',
    temat: '',
    tresc: '',
    zgoda: false,
    firma: '', // honeypot - ukryty w szablonie, wypełniają go tylko boty
  };

  ngOnInit(): void {
    // input jest gotowy dopiero po utworzeniu komponentu, stąd ustawienie tutaj
    if (this.temat()) this.model.temat = this.temat();
  }

  protected async wyslij(): Promise<void> {
    const { imie, email, temat, tresc, zgoda } = this.model;
    if (!imie || !email || !temat || !tresc || !zgoda || this.wysylanie()) return;

    this.wysylanie.set(true);
    this.blad.set(false);

    const en = this.jezyki.jezyk() === 'en';
    const ok = await this.formularze.wyslij('kontakt', {
      ...this.model,
      /* Rejestracja pracuje po polsku - znacznik mówi, że trzeba odpisać po angielsku. */
      tresc: en ? `[Wiadomość z angielskiej wersji strony] ${tresc}` : tresc,
      ...(this.placowka() ? { placowka: this.placowka() } : {}),
    });

    this.wysylanie.set(false);
    if (ok) this.wyslano.set(true);
    else this.blad.set(true);
  }
}
