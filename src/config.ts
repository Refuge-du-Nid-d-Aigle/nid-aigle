/**
 * Réglages globaux du site.
 *
 * ▸ BOOKING_OPEN : passe à `true` quand les réservations rouvrent.
 *   - false → bandeau « réservations fermées » sur l'accueil et la page Tarifs,
 *             bouton « Réserver en ligne » masqué.
 *   - true  → comportement normal.
 *   Les textes du bandeau sont dans i18n (clé `bookingNotice`).
 */
export const BOOKING_OPEN = false;
