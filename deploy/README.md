# Formularze na hostingu PHP (Plesk)

Strona to statyczny build Angulara, a formularze obsługuje jeden plik PHP.
Nie ma Node'a, procesu w tle ani Composera - działa na zwykłym hostingu.

## Pliki

| Plik | Rola |
|---|---|
| `public/api/formularz.php` | odbiera zgłoszenia, waliduje, wybiera adresata, wysyła |
| `public/api/lib/smtp.php` | klient SMTP (EHLO, STARTTLS, AUTH LOGIN, DATA) |
| `deploy/amicare-config.example.php` | wzór konfiguracji - hasło skrzynki wpisujesz na serwerze |

Katalog `public/` Angular kopiuje do builda, więc po `npm run build` pliki lądują
w `dist/amicare/browser/api/`. Nic nie trzeba wgrywać osobno.

## Routing adresów

| Formularz | Gdzie na stronie | Warunek | Adres |
|---|---|---|---|
| `badanie-kliniczne` | `/badania-kliniczne`, dialog po kliknięciu w badanie | zawsze | `a.gora@amicare.pl` |
| `wywiad` | popup wywiadu wstępnego | zawsze | `a.gora@amicare.pl` |
| `kontakt` | sekcja „Umów wizytę" na stronie placówki | placówka w Jeleniej Górze | `office@amicare.pl` |
| `kontakt` | `/kontakt`, formularz placówki | temat `badania-kliniczne` | `a.gora@amicare.pl` |
| `kontakt` | `/kontakt`, formularz placówki | temat `wizyta` | `klinika@amicare.pl` |
| `kontakt` | `/kontakt` | pozostałe tematy | `rejestracja@amicare.pl` |

Adresy siedzą w stałych na górze `formularz.php`. Frontend przysyła tylko klucz
formularza - nigdy adresu odbiorcy, żeby nikt nie zrobił z serwera relaya do spamu.

## Wdrożenie krok po kroku

1. **Skrzynka nadawcza.** W Plesku: Poczta → Utwórz adres, np. `formularz@amicare.pl`.
   Zapisz hasło. Wysyłka musi iść z adresu, którym logujesz się do SMTP - inaczej
   serwer pocztowy odrzuci maila.

2. **Konfiguracja poza katalogiem WWW.** Skopiuj `deploy/amicare-config.example.php`
   na serwer jako `amicare-config.php` **jeden poziom nad `httpdocs`**:

   ```
   /var/www/vhosts/amicare.pl/amicare-config.php     <- tutaj
   /var/www/vhosts/amicare.pl/httpdocs/api/formularz.php
   ```

   Wpisz hasło skrzynki, ustaw uprawnienia `600` (Pliki → prawa dostępu).
   Poza `httpdocs` plik jest nieosiągalny z przeglądarki.

3. **Wgraj build.** Zawartość `dist/amicare/browser/` do `httpdocs/`.

4. **Sprawdź, że PHP działa dla domeny.** Plesk → Ustawienia hostingu → obsługa PHP
   włączona, wersja 8.0 lub nowsza (kod używa `str_contains`-owej składni typów
   i wyrażeń strzałkowych).

5. **Test.** Wyślij formularz ze strony. Gdy nie dojdzie, ustaw w konfiguracji
   `'debug' => true` - odpowiedź HTTP pokaże wtedy transkrypt rozmowy z SMTP.
   Po testach wyłącz.

### Testy bez zasypywania rejestracji

W konfiguracji odkomentuj `mail_to_override`, żeby przekierować wszystkie
zgłoszenia na własny adres:

```php
'mail_to_override' => ['*' => 'ty@example.com'],
```

## Zabezpieczenia

- **Honeypot** - ukryte pole `firma`; wypełnione = bot, serwer udaje sukces i nie wysyła.
- **Limit** - 5 zgłoszeń z jednego IP na godzinę (`rate_limit_max`, `rate_limit_window`).
- **Origin** - POST z obcej domeny dostaje 403 (`allowed_origins`).
- **Nagłówki** - z imienia i adresu wycinane są znaki nowej linii, więc nie da się
  wstrzyknąć dodatkowych nagłówków maila.

## Kody odpowiedzi

| Kod | Znaczenie |
|---|---|
| `200 {"ok":true}` | wysłane (albo złapany bot) |
| `400 invalid_json` | zepsute ciało żądania |
| `403 forbidden_origin` | POST spoza dozwolonych domen |
| `404 unknown_form` | zły `?typ=` |
| `405 method_not_allowed` | nie POST |
| `422 validation` | braki w polach - lista w `fields` |
| `429 rate_limited` | przekroczony limit z jednego IP |
| `500 send_failed` | brak hasła SMTP albo błąd wysyłki - szczegóły w logu błędów PHP |

## Backend w Node

Katalog `server/` zawiera równoważny backend na Express + nodemailer, słuchający
na `/api/formularz/:typ`. Nie jest potrzebny przy hostingu PHP - zostaje jako
alternatywa dla wdrożenia na własnym VPS. Gdy wracasz na Node, w
`src/app/config/api.config.ts` wpisz `/api/formularz`, a w `formularze.ts` zmień
`?typ=` z powrotem na segment ścieżki.
