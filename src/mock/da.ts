// Options de la direction artistique (PRD §5.2).

export const TYPES = ["Face cam", "Faceless (mains, écran, objets)", "Lifestyle (plans de ta journée)"];

export interface Palette {
  name: string;
  colors: [string, string, string]; // signature, fond, texte
}
export const PAL: Palette[] = [
  { name: "Cerise", colors: ["#6B0B0C", "#FFF8CA", "#2D120D"] },
  { name: "Doux & nude", colors: ["#C8A49F", "#F5EDE3", "#5B4636"] },
  { name: "Noir & blanc chic", colors: ["#111111", "#FFFFFF", "#9A9A9A"] },
  { name: "Pop & lumineux", colors: ["#FF5DA2", "#FFE45C", "#2B2BFF"] },
  { name: "Nature", colors: ["#4F6B4A", "#EDE6D6", "#B08A5A"] },
  { name: "Bleu océan", colors: ["#1E4E79", "#CDE3E8", "#F4F1EA"] },
];

export const FONTS = [
  "Gras + italique élégant",
  "Tout en gras moderne",
  "Machine à écrire",
  "Manuscrite douce",
  "Classique chic (type magazine)",
  "Ronde et douce",
  "Fine et minimaliste",
  "Rétro",
  "Ma police",
];

/** Familles CSS de chaque police (index 8 = police importée). */
export const FFAM = [
  "system-ui, -apple-system, sans-serif",
  "system-ui, -apple-system, sans-serif",
  "'Courier New', Courier, monospace",
  "'Snell Roundhand', 'Brush Script MT', cursive",
  "Didot, 'Bodoni 72', 'Playfair Display', Georgia, serif",
  "ui-rounded, 'SF Pro Rounded', Nunito, system-ui, sans-serif",
  "'Helvetica Neue', Helvetica, Arial, sans-serif",
  "Rockwell, 'Cooper Black', 'Roboto Slab', Georgia, serif",
  "'MaPolice', system-ui, sans-serif",
];
export const FW = [800, 900, 400, 400, 400, 700, 300, 700, 700];
/** Majuscules et espacement de certaines polices. */
export const FSTYLE: Record<number, { textTransform?: "uppercase"; letterSpacing?: string }> = {
  1: { textTransform: "uppercase" },
  6: { textTransform: "uppercase", letterSpacing: "0.12em" },
};

export const SUBS = [
  "Courts, sans fond, mot-clé en grand",
  "Phrase entière dans un bloc",
  "Mot par mot, très dynamique",
  "Pas de sous-titres",
];

export const RYTHMES = ["Rapide : je coupe tous les blancs", "Équilibré", "Doux et posé"];

/** Étape 2 du skill de montage selon le rythme (PRD §5.4). */
export const RYTHME_SKILL = [
  "Coupe tous les blancs et les hésitations.",
  "Coupe les blancs trop longs, garde un rythme naturel.",
  "Garde les respirations, coupe seulement les erreurs.",
];

export const DEFAULT_COLORS: [string, string, string] = ["#6B0B0C", "#FFF8CA", "#2D120D"];
