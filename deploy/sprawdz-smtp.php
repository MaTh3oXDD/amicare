<?php
/**
 * Diagnostyka SMTP - sprawdza, ktora kombinacja hosta, portu i szyfrowania
 * dziala dla skrzynki wpisanej w amicare-config.php.
 *
 * UZYCIE (na serwerze, nie lokalnie):
 *   1. Wgraj ten plik do httpdocs/api/ obok formularz.php
 *   2. Otworz https://amicare.pl/api/sprawdz-smtp.php?klucz=<TOKEN z ponizszej stalej>
 *   3. Przepisz kombinacje, ktora dostala [OK], do amicare-config.php
 *   4. USUN TEN PLIK Z SERWERA
 *
 * Kazda dzialajaca kombinacja wysyla jednego testowego maila na adres tej samej
 * skrzynki - wiec po udanej diagnostyce zajrzyj do niej i sprawdz, czy wiadomosc
 * doszla. Nic nie leci do rejestracji ani do pacjentow.
 */

declare(strict_types=1);

// Bez zgadniecia tego ciagu strona zwraca 404. Zmien na wlasny przed wgraniem.
const KLUCZ = 'amicare-diag-2026';

if (($_GET['klucz'] ?? '') !== KLUCZ) {
    http_response_code(404);
    exit('Not found');
}

require __DIR__ . '/lib/smtp.php';

header('Content-Type: text/plain; charset=utf-8');

$sciezkiConfig = [__DIR__ . '/../../amicare-config.php', '/etc/amicare/config.php'];
$config = null;
foreach ($sciezkiConfig as $sciezka) {
    if (is_readable($sciezka)) {
        $config = require $sciezka;
        echo "Konfiguracja: {$sciezka}\n";
        break;
    }
}

if (!is_array($config)) {
    exit("BLAD: nie znaleziono amicare-config.php. Sprawdzone sciezki:\n  " . implode("\n  ", $sciezkiConfig) . "\n");
}

$user = (string) ($config['smtp_user'] ?? '');
$pass = (string) ($config['smtp_pass'] ?? '');
$from = (string) ($config['mail_from'] ?? $user);

if ($user === '' || $pass === '') {
    exit("BLAD: w konfiguracji brakuje smtp_user albo smtp_pass\n");
}

echo "Skrzynka:     {$user}\n";
echo "PHP:          " . PHP_VERSION . "\n\n";

$domena = substr(strrchr($user, '@') ?: '', 1);

// Kolejnosc od najbardziej prawdopodobnej: poczta zwykle stoi na tym samym
// serwerze co strona, wtedy localhost dziala bez szyfrowania i bez limitow.
$kombinacje = [
    ['localhost', 25, 'none'],
    ['localhost', 587, 'tls'],
    ['mail.' . $domena, 587, 'tls'],
    ['mail.' . $domena, 465, 'ssl'],
    ['mail.' . $domena, 25, 'none'],
    [$domena, 587, 'tls'],
    [$domena, 465, 'ssl'],
];

$dzialajace = [];

foreach ($kombinacje as [$host, $port, $szyfr]) {
    printf('%-28s port %-4d %-5s ... ', $host, $port, $szyfr);

    // Najpierw samo polaczenie - bez tego nie ma sensu probowac logowania.
    $errno = 0;
    $errstr = '';
    $gniazdo = @stream_socket_client(
        ($szyfr === 'ssl' ? 'ssl://' : '') . $host . ':' . $port,
        $errno,
        $errstr,
        5,
        STREAM_CLIENT_CONNECT
    );

    if ($gniazdo === false) {
        echo "[--] brak polaczenia ({$errstr})\n";
        continue;
    }
    fclose($gniazdo);

    $mailer = new SmtpMailer($host, $port, $user, $pass, $szyfr, 10);

    try {
        // Odbiorca to ta sama skrzynka, ktora sie loguje - test nie dotyka
        // skrzynek rejestracji ani pacjentow.
        $mailer->send(
            $from,
            'Test AmiCare',
            $user,
            'Test SMTP: ' . $host . ':' . $port . ' ' . $szyfr,
            "Ta wiadomosc potwierdza, ze wysylka dziala.\nHost: {$host}\nPort: {$port}\nSzyfrowanie: {$szyfr}"
        );

        echo "[OK] zalogowano i wyslano testowego maila\n";
        $dzialajace[] = [$host, $port, $szyfr];
    } catch (SmtpException $e) {
        echo '[!!] ' . $e->getMessage() . "\n";
    }
}

echo "\n";

if ($dzialajace === []) {
    echo "Zadna kombinacja nie zadzialala.\n\n";
    echo "Co sprawdzic:\n";
    echo "  1. Czy skrzynka {$user} istnieje w Plesku (Poczta -> Adresy e-mail)\n";
    echo "  2. Czy haslo w amicare-config.php jest aktualne\n";
    echo "  3. Czy hosting nie blokuje wychodzacego SMTP dla skryptow PHP\n";
    echo "     (Plesk -> Ustawienia serwera pocztowego -> zezwol na relay)\n";
    exit;
}

echo "Dzialajace ustawienia - przepisz pierwsze z nich do amicare-config.php:\n\n";
foreach ($dzialajace as [$host, $port, $szyfr]) {
    echo "    'smtp_host' => '{$host}',\n";
    echo "    'smtp_port' => {$port},\n";
    echo "    'smtp_encryption' => '{$szyfr}',\n\n";
}

echo "PAMIETAJ: usun ten plik z serwera po zakonczeniu diagnostyki.\n";
