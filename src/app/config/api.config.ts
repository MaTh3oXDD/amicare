// Backend formularzy kontaktowych: public/api/formularz.php (PHP, hosting Plesk).
// Typ formularza jedzie w query (?typ=kontakt), bo hosting nie przepisuje sciezek.
// Alternatywny backend w Node (katalog server/) slucha na /api/formularz/:typ.
export const API_CONFIG = {
  formularzEndpoint: '/api/formularz.php',
};
