# Wdrożenie na Plesku — krok po kroku

Podmiana starego WordPressa na nową stronę razem z formularzami PHP.
Bez skryptów, bez konsoli, bez ruszania DNS-u — wszystko przez panel.

**Metoda:** nowa strona ląduje w osobnym folderze obok starego. Przełączasz jedno pole
w Plesku („katalog główny dokumentów") i domena zaczyna pokazywać nową wersję.
Powrót to zmiana tego samego pola z powrotem — kilkanaście sekund, bez kasowania czegokolwiek.

| | |
|---|---|
| Co jest teraz | WordPress w katalogu `httpdocs` |
| Co wgrywasz | `dist/amicare-strona.zip` — 8,2 MB, 343 pliki |
| Gdzie wyląduje | nowy katalog `nowa` |
| Serwer | 81.186.225.103, użytkownik `amicar757` |

---

## 1. Kopia zapasowa

Pięć minut, jedno kliknięcie, ratuje przed wszystkim naraz — także przed przypadkowym
skasowaniem bazy danych, której kopiowanie folderów nie obejmuje.

1. `Strony & Domeny → amicare.pl → Kopia zapasowa & Przywracanie`
2. **Utwórz kopię zapasową**
3. Zaznacz **Konfigurację i zawartość**, typ **Pełna**, przechowywanie na serwerze
4. **OK** i poczekaj, aż zniknie pasek postępu

## 2. Skrzynka formularz@amicare.com.pl

Z niej PHP loguje się do poczty i wysyła zgłoszenia z formularzy.

1. `Poczta → Utwórz adres e-mail`
2. Nazwa `formularz`, domena `amicare.com.pl`
3. Hasło `tpm563&sH1yajILbc` — dokładnie to, które mam wpisane w konfiguracji
4. Zapisz

Wolisz inne hasło? Ustaw dowolne i powiedz jakie — podmienię w pliku. Musi zgadzać się
co do znaku.

## 3. Nowy katalog na stronę

1. Wejdź w `Pliki` (menu po lewej)
2. Menedżer otwiera katalog domowy — widzisz w nim `httpdocs`. **Zostajesz na tym poziomie**
3. **Utwórz katalog** o nazwie `nowa`

Struktura po tym kroku:

```
/                        ← katalog domowy
├── httpdocs/            ← stary WordPress, nietknięty
└── nowa/                ← tu wyląduje nowa strona
```

## 4. Wgraj stronę do nowego katalogu

1. Wejdź do katalogu `nowa`
2. **Wgraj pliki** → wybierz `amicare-strona.zip` z pulpitu (leży w `Amicare/dist/`)
3. Po wgraniu kliknij prawym na archiwum → **Wypakuj pliki**
4. Usuń archiwum — nie jest już potrzebne
5. Sprawdź, czy w `nowa` leżą: `index.html`, `.htaccess`, katalog `api`

`.htaccess` jest plikiem ukrytym. Jeśli go nie widzisz, włącz wyświetlanie plików
ukrytych — ikona ustawień nad listą plików.

## 5. Plik z hasłem — piętro wyżej niż strona

`amicare-config.php` zawiera hasło skrzynki, więc nie może leżeć w katalogu dostępnym
z internetu.

1. Wróć do katalogu domowego (tam gdzie `httpdocs` i `nowa`)
2. **Wgraj pliki** → `amicare-config.php` z katalogu projektu na pulpicie
3. Prawym na plik → **Zmień uprawnienia** → tylko właściciel: odczyt i zapis (600)

Struktura:

```
/
├── amicare-config.php   ← hasło, niedostępne z przeglądarki
├── httpdocs/            ← stary WordPress
└── nowa/                ← nowa strona
    └── api/formularz.php
```

Kod szuka konfiguracji dwa poziomy nad sobą — z `nowa/api/` wypada dokładnie na katalog
domowy. Ścieżka się zgadza, nic nie trzeba zmieniać.

## 6. Przełącz domenę na nowy katalog

Ten jeden ruch podmienia stronę.

1. `Strony & Domeny → amicare.pl → Hosting i DNS → Ustawienia hostingu`
2. Znajdź pole **Katalog główny dokumentów** (Document root) — stoi w nim `httpdocs`
3. Zmień na `nowa`
4. **Zastosuj** / **OK**

Odśwież `amicare.pl` — powinna pokazać się nowa strona. Certyfikat SSL, poczta i DNS
zostają bez zmian; przełącznik dotyczy wyłącznie tego, który folder Apache serwuje.

> **Powrót do WordPressa:** wpisz z powrotem `httpdocs` i zastosuj. Stara strona wraca
> w tym samym stanie, w jakim była — nic z niej nie usuwałeś.

## 7. Lista kontrolna

| Adres | Co ma się stać |
|---|---|
| `amicare.pl` | strona główna, nowa szata |
| `amicare.pl/cennik` | tabele cen, „zł" nie łamie się do drugiej linii |
| `amicare.pl/konsultacje-specjalistyczne/dermatologia` | nowa podstrona |
| `amicare.pl/placowki/lodz-romanowska#zapis` | zjeżdża wprost do formularza |
| `amicare.pl/kontakt` | zdjęcie w tle, karty placówek |
| `www.amicare.pl` | przekierowanie na wersję bez www |
| `amicare.pl/amicare-config.php` | **404** — plik z hasłem niedostępny |
| `amicare.pl/nie-ma-takiej-strony` | 404, nie strona główna |

**Jeśli strona główna działa, ale podstrony dają 404** — serwer nie czyta `.htaccess`.
W Plesku: `Ustawienia Apache i nginx` → odznacz **Obsługa plików statycznych przez nginx**
(Smart static files processing). Alternatywa: w polu **Dodatkowe dyrektywy nginx** wklej
zawartość `seo-migracja/serwer/redirects.nginx.conf` z projektu. Napisz, jeśli tak wyjdzie —
podeślę gotowy blok.

## 8. Test formularza

1. Wejdź na `amicare.pl/kontakt`, wypełnij własnym adresem
2. Temat „Jestem pacjentką/em i mam pytanie" — taka wiadomość idzie na `rejestracja@amicare.pl`
3. Wyślij i sprawdź, czy przyszła

**Jeśli wyskoczy błąd wysyłki**, to prawie zawsze ustawienia SMTP. W konfiguracji stoi
`debug => true`, więc odpowiedź serwera pokaże dokładny powód. Zamiast zgadywać, podmień
w `amicare-config.php` te trzy linie i po każdej zmianie wyślij formularz ponownie —
jeden z wariantów zadziała:

```php
// wariant A (wpisany teraz)
'smtp_host' => 'mail.amicare.com.pl',
'smtp_port' => 587,
'smtp_encryption' => 'tls',

// wariant B — poczta na tym samym serwerze co strona
'smtp_host' => 'localhost',
'smtp_port' => 25,
'smtp_encryption' => 'none',

// wariant C — połączenie szyfrowane od początku
'smtp_host' => 'mail.amicare.com.pl',
'smtp_port' => 465,
'smtp_encryption' => 'ssl',
```

Właściwe dane znajdziesz też w panelu: `Poczta → formularz@amicare.com.pl` → sekcja
z ustawieniami programu pocztowego pokazuje host i porty.

## 9. Wyłącz tryb diagnostyczny

Po udanym teście:

1. Menedżer plików → `amicare-config.php` → **Edytuj**
2. `'debug' => true` na `'debug' => false`
3. Zapisz

---

## Gdy coś pójdzie źle

**Nowa strona nie działa jak trzeba**
`Ustawienia hostingu` → katalog główny dokumentów z powrotem na `httpdocs` → zastosuj.
WordPress wraca natychmiast. Poprawiamy nową wersję na spokojnie, w katalogu `nowa`,
bez presji.

**Formularze nie wysyłają, ale strona stoi**
Nic nie cofaj. Przejdź warianty SMTP z kroku 8 i prześlij mi komunikat błędu.

**Coś większego się posypało**
`Kopia zapasowa & Przywracanie` → kopia z kroku 1 → **Przywróć**.

---

## Wgrywanie poprawek później

Gdy zmienię coś w kodzie, dostajesz nowy `amicare-strona.zip`. Wtedy:

1. Katalog `nowa` → zaznacz wszystko **poza** archiwum → usuń
2. Wgraj nowy zip → wypakuj → usuń archiwum

`amicare-config.php` leży piętro wyżej, więc podmiana strony go nie dotyka — hasło
zostaje na miejscu.

Plik `deploy/sprawdz-smtp.php` w projekcie to opcjonalne narzędzie diagnostyczne.
Przy tej instrukcji nie jest potrzebne — możesz je zignorować.
