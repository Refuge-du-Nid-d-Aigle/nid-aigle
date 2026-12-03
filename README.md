# Refuge du Nid d'Aigle — site web

Site statique [Astro](https://astro.build) + Tailwind, en français et en anglais.

## Ouvrir / fermer les réservations

Tout se règle dans **`src/config.ts`**, sans ordinateur de dev :

1. Sur GitHub, ouvrir `src/config.ts` et cliquer sur le crayon ✏️
2. Modifier les valeurs :
   - `open` : `true` = réservations ouvertes, `false` = fermées
   - `season` : année affichée (« Saison 2026 », carte Tarifs, meta…)
   - `reopening` : phrase optionnelle (FR + EN), par ex. « Ouverture des réservations prévue en avril 2027. » ; `null` = rien
3. Cliquer sur « Commit changes » sur `main` : le site est en ligne 1 à 2 minutes plus tard

| | Ouvertes (`open: true`) | Fermées (`open: false`) |
|---|---|---|
| Accueil | Bouton « Réserver une nuitée » | Bandeau d'information + bouton « Voir les tarifs » |
| Tarifs | Bloc « Réserver votre nuitée » + bouton vers la plateforme | Bloc « Réservations fermées » + contact par email |

Les textes fixes (bandeau, bloc fermé) sont dans `src/i18n/fr.ts` et `src/i18n/en.ts`
(clés `bookingNotice` et `tarifs.bookingClosed`).

## Pages légales (mentions légales, CGV)

Le texte est en Markdown, un fichier par page et par langue, dans **`src/content/legal/`** :

| Fichier | Page |
|---|---|
| `legal-notice.fr.md` / `.en.md` | `/fr/legal-notice` — Mentions légales & confidentialité |
| `booking-terms.fr.md` / `.en.md` | `/fr/booking-terms` — Conditions générales de vente |

- Modifier le texte → éditer le `.md` (sur GitHub avec le crayon ✏️), puis mettre à jour la date `updated` en haut du fichier.
- Les infos encore manquantes sont entourées de `<mark>…</mark>` (surlignées en jaune sur le site) : chercher `À COMPLÉTER` / `TO BE COMPLETED`.
- La version française fait foi : toute modification doit être reportée dans les deux langues.

## Développement

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```
