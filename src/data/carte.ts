/**
 * ─────────────────────────────────────────────────────────────
 *  MODIFIER LA CARTE (plats, douceurs, boissons)
 * ─────────────────────────────────────────────────────────────
 *  1. Sur GitHub, ouvrir ce fichier → icône crayon ✏️
 *  2. Modifier, ajouter ou supprimer une ligne (voir le modèle ci-dessous)
 *  3. « Commit changes » sur `main`
 *  → Cloudflare Pages reconstruit le site, en ligne en 1-2 min.
 *
 *  Modèle d'une ligne :
 *    {
 *      name: { fr: "Café", en: "Coffee" },
 *      description: { fr: "…", en: "…" },   // facultatif
 *      price: 2.5,                           // facultatif — en euros
 *    },
 *
 *  ▸ Prix : un nombre, avec un POINT pour les centimes (2.5 → « 2,50 € »).
 *    Sans `price`, la ligne s'affiche sans prix.
 *  ▸ Chaque texte existe en français (`fr`) ET en anglais (`en`).
 *  ▸ L'ordre des catégories et des lignes ici = l'ordre sur le site.
 *  ▸ Attention aux virgules en fin de ligne et aux accolades : une erreur
 *    de syntaxe fait échouer la mise en ligne (l'ancien site reste en ligne).
 * ─────────────────────────────────────────────────────────────
 */

export type Localized = { fr: string; en: string };

export type CarteItem = {
  name: Localized;
  description?: Localized;
  /** Prix en euros. Absent → ligne affichée sans prix. */
  price?: number;
};

export type CarteCategory = {
  /** Identifiant technique (ancre d'URL), sans espace ni accent. */
  id: string;
  title: Localized;
  /** Précision affichée sous le titre (horaires de service…). Facultatif. */
  note?: Localized;
  items: CarteItem[];
};

export const carte: CarteCategory[] = [
  {
    id: "plats",
    title: { fr: "Plats", en: "Mains" },
    note: { fr: "Servis de 11h30 à 15h", en: "Served from 11:30 am to 3 pm" },
    items: [
      {
        name: { fr: "Soupe du jour", en: "Soup of the day" },
        description: { fr: "Tomme et pain", en: "With tomme cheese and bread" },
        price: 13,
      },
      {
        name: { fr: "Quiche du jour", en: "Quiche of the day" },
        description: { fr: "Salade", en: "With salad" },
        price: 13,
      },
      {
        name: { fr: "Pâtes", en: "Pasta" },
        description: { fr: "Sauce du jour", en: "Sauce of the day" },
        price: 16,
      },
      {
        name: { fr: "Planche charcuterie-fromages", en: "Charcuterie & cheese board" },
        price: 19,
      },
      {
        name: { fr: "Omelette nature", en: "Plain omelette" },
        description: { fr: "Salade", en: "With salad" },
        price: 13,
      },
      {
        name: { fr: "Omelette fromage", en: "Cheese omelette" },
        description: { fr: "Salade", en: "With salad" },
        price: 15,
      },
      {
        name: { fr: "Omelette complète", en: "Full omelette" },
        description: {
          fr: "Pomme de terre, lardons, fromage · salade",
          en: "Potato, bacon, cheese · with salad",
        },
        price: 17,
      },
    ],
  },
  {
    id: "douceurs",
    title: { fr: "Douceurs & desserts", en: "Sweets & desserts" },
    items: [
      {
        name: { fr: "Formule café + viennoiserie", en: "Coffee + pastry" },
        price: 5,
      },
      { name: { fr: "Croissant au beurre", en: "Butter croissant" }, price: 3 },
      { name: { fr: "Pain au chocolat", en: "Pain au chocolat" }, price: 3 },
      { name: { fr: "Banana bread", en: "Banana bread" }, price: 7 },
      { name: { fr: "Tarte aux myrtilles", en: "Blueberry tart" }, price: 7 },
      { name: { fr: "Dessert du jour", en: "Dessert of the day" }, price: 7 },
      {
        name: { fr: "Fromage blanc", en: "Fromage blanc" },
        description: { fr: "Myrtilles ou framboises", en: "With blueberries or raspberries" },
        price: 6,
      },
      { name: { fr: "Cookie", en: "Cookie" }, price: 5 },
    ],
  },
  {
    id: "boissons-chaudes",
    title: { fr: "Boissons chaudes", en: "Hot drinks" },
    items: [
      { name: { fr: "Café", en: "Coffee" }, price: 2.5 },
      { name: { fr: "Café au lait", en: "Coffee with milk" }, price: 3.5 },
      { name: { fr: "Thé / tisane", en: "Tea / herbal tea" }, price: 4 },
      { name: { fr: "Chocolat chaud", en: "Hot chocolate" }, price: 5 },
    ],
  },
  {
    id: "softs",
    title: { fr: "Softs", en: "Soft drinks" },
    items: [
      {
        name: { fr: "Sodas 33 cl", en: "Sodas 33 cl" },
        description: {
          fr: "Coca-Cola, Ice Tea, Sprite, Oasis, Schweppes, Orangina",
          en: "Coca-Cola, Ice Tea, Sprite, Oasis, Schweppes, Orangina",
        },
        price: 4,
      },
      {
        name: { fr: "Sodas 50 cl", en: "Sodas 50 cl" },
        description: { fr: "Coca-Cola, Powerade", en: "Coca-Cola, Powerade" },
        price: 5,
      },
      { name: { fr: "Perrier 33 cl", en: "Perrier 33 cl" }, price: 4 },
      {
        name: { fr: "Kombucha framboise-hibiscus", en: "Raspberry-hibiscus kombucha" },
        price: 6,
      },
      { name: { fr: "Symples thym-citron", en: "Symples thyme-lemon" }, price: 6 },
    ],
  },
  {
    id: "eaux",
    title: { fr: "Eaux minérales", en: "Mineral water" },
    items: [
      { name: { fr: "Evian 50 cl", en: "Evian 50 cl" }, price: 4 },
      { name: { fr: "Evian 1 L", en: "Evian 1 L" }, price: 5 },
      { name: { fr: "Cristaline 1,5 L", en: "Cristaline 1.5 L" }, price: 6 },
      { name: { fr: "Badoit pétillante", en: "Badoit sparkling water" }, price: 6 },
    ],
  },
  {
    id: "bieres",
    title: { fr: "Bières", en: "Beers" },
    items: [
      {
        name: { fr: "Big Mountain pression 25 cl", en: "Big Mountain draught 25 cl" },
        description: { fr: "Blonde ou blanche", en: "Blonde or wheat beer" },
        price: 4,
      },
      {
        name: { fr: "Big Mountain pression 50 cl", en: "Big Mountain draught 50 cl" },
        description: { fr: "Blonde ou blanche", en: "Blonde or wheat beer" },
        price: 8,
      },
      { name: { fr: "Bière sans alcool", en: "Alcohol-free beer" }, price: 5 },
      {
        name: { fr: "La Pieuca 33 cl", en: "La Pieuca 33 cl" },
        description: { fr: "Blonde ou IPA", en: "Blonde or IPA" },
        price: 7,
      },
      {
        name: { fr: "Mont-Blanc 33 cl", en: "Mont-Blanc 33 cl" },
        description: {
          fr: "Blonde, rousse, blanche ou IPA",
          en: "Blonde, amber, wheat or IPA",
        },
        price: 7,
      },
    ],
  },
  {
    id: "vins",
    title: { fr: "Vins", en: "Wines" },
    note: { fr: "Rouge, blanc ou rosé", en: "Red, white or rosé" },
    items: [
      { name: { fr: "Verre", en: "Glass" }, price: 4 },
      { name: { fr: "¼ pichet", en: "¼ carafe" }, price: 6 },
      { name: { fr: "½ pichet", en: "½ carafe" }, price: 10 },
      { name: { fr: "Pichet 1 L", en: "1 L carafe" }, price: 18 },
      {
        name: { fr: "Bouteille", en: "Bottle" },
        description: { fr: "Rouge ou blanc", en: "Red or white" },
        price: 25,
      },
      {
        name: { fr: "Champagne", en: "Champagne" },
        description: { fr: "Bouteille", en: "Bottle" },
        price: 50,
      },
    ],
  },
];

/**
 * Formate un prix selon la langue, au format déjà utilisé sur le site (« 80 € »).
 *   formatPrice(13, "fr")  → "13 €"
 *   formatPrice(2.5, "fr") → "2,50 €"
 *   formatPrice(2.5, "en") → "2.50 €"
 */
export function formatPrice(price: number, lang: "fr" | "en"): string {
  const digits = Number.isInteger(price) ? 0 : 2;
  const n = price.toLocaleString(lang === "fr" ? "fr-FR" : "en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${n} €`;
}
