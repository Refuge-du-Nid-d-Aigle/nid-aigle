/**
 * ─────────────────────────────────────────────────────────────
 *  OUVRIR / FERMER LES RÉSERVATIONS
 * ─────────────────────────────────────────────────────────────
 *  1. Sur GitHub, ouvrir ce fichier → icône crayon ✏️
 *  2. Modifier `open` (et si besoin `season` / `reopening`)
 *  3. « Commit changes » sur `main`
 *  → Cloudflare Pages reconstruit le site, en ligne en 1-2 min.
 *
 *  Le site est statique : la valeur est figée au moment du build,
 *  rien ne bascule tout seul à une date donnée.
 * ─────────────────────────────────────────────────────────────
 */
export const booking = {
  /**
   * true  → réservations ouvertes : boutons vers la plateforme de réservation.
   * false → réservations fermées : bandeau sur l'accueil, bloc « Réservations
   *         fermées » sur la page Tarifs, plus aucun lien « réserver ».
   */
  open: false,

  /**
   * Saison affichée sur le site (« Saison 2026 », meta description, carte Tarifs…).
   * À changer quand la grille tarifaire de la nouvelle saison est en ligne.
   */
  season: 2026,

  /**
   * Phrase optionnelle affichée quand les réservations sont fermées
   * (bandeau de l'accueil + page Tarifs). `null` = pas de phrase.
   * Exemple :
   *   reopening: {
   *     fr: "Ouverture des réservations prévue en avril 2027.",
   *     en: "Bookings are expected to open in April 2027.",
   *   },
   */
  reopening: null as { fr: string; en: string } | null,
};
