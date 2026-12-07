// Données du quiz branding et des profils (PRD §4). Données fictives « en dur » :
// à remplacer plus tard par des tables Supabase si on veut les éditer sans déployer.

export interface QuizOption {
  label: string;
  p?: number;
  f?: number;
  r?: number;
}
export interface QuizQuestion {
  title: string;
  help?: string;
  max: number;
  w: number;
  options: QuizOption[];
}

export const QUIZ: QuizQuestion[] = [
  {
    title: "Choisis 3 mots qui te ressemblent",
    help: "Ceux qui te viennent en premier, pas ceux que tu « devrais » choisir.",
    max: 3,
    w: 1,
    options: [
      { label: "Élégante", p: 0 },
      { label: "Douce", p: 1 },
      { label: "Audacieuse", p: 0 },
      { label: "Fun", p: 3 },
      { label: "Naturelle", p: 4 },
      { label: "Minimaliste", p: 2 },
      { label: "Chaleureuse", p: 1 },
      { label: "Lumineuse", p: 5 },
      { label: "Libre", p: 5 },
      { label: "Sereine", p: 4 },
      { label: "Pro et carrée", p: 2 },
      { label: "Créative", p: 3 },
    ],
  },
  {
    title: "Ton univers",
    help: "De quoi parlent surtout tes vidéos ?",
    max: 1,
    w: 2.2,
    options: [
      { label: "Voyage & évasion", p: 5 },
      { label: "Business & ambition", p: 2 },
      { label: "Beauté & bien-être", p: 1 },
      { label: "Créatif & artistique", p: 3 },
      { label: "Lifestyle & cosy", p: 0 },
      { label: "Food & maison", p: 4 },
      { label: "Sport & énergie", p: 3 },
      { label: "Autre" },
    ],
  },
  {
    title: "L'énergie de tes vidéos",
    max: 1,
    w: 1,
    options: [
      { label: "Calme et posée", r: 2 },
      { label: "Équilibrée", r: 1 },
      { label: "Pleine d'énergie", r: 0 },
    ],
  },
  {
    title: "Ce que ta cible doit ressentir en te voyant",
    max: 1,
    w: 2,
    options: [
      { label: "Inspirée", f: 0, p: 0 },
      { label: "Rassurée", f: 3, p: 1 },
      { label: "Motivée", f: 1, p: 2 },
      { label: "Amusée", f: 1, p: 3 },
      { label: "Apaisée", f: 3, p: 4 },
      { label: "Curieuse", f: 2, p: 5 },
    ],
  },
  {
    title: "Le compte dont tu rêves ressemble à…",
    max: 1,
    w: 2.4,
    options: [
      { label: "Un moodboard élégant", f: 0, p: 0 },
      { label: "Un carnet intime", f: 3, p: 1 },
      { label: "Un magazine chic", f: 0, p: 2 },
      { label: "Une vitrine colorée", f: 1, p: 3 },
      { label: "Un journal de bord", f: 2, p: 4 },
      { label: "Une carte postale", f: 2, p: 5 },
    ],
  },
];

/** Index de l'option « Autre » de la question univers. */
export const UNIV_AUTRE = 7;

export const NAMES = [
  "Élégante & chaleureuse",
  "Douce & intime",
  "Chic & épurée",
  "Pop & pétillante",
  "Naturelle & authentique",
  "Évasion & sérénité",
];

export const TONE = [
  "Tu parles comme à une amie que tu inspires : des phrases courtes, un mot fort, une touche d'élégance.",
  "Tu parles doucement, avec bienveillance : tu rassures, tu racontes, tu prends ton temps.",
  "Tu vas droit au but : peu de mots, des phrases nettes, rien de superflu.",
  "Tu parles avec énergie et humour : des phrases qui claquent, des expressions du quotidien.",
  "Tu parles vrai, simplement : tu montres les coulisses, sans filtre ni jargon.",
  "Tu fais voyager : des images, des sensations, une voix posée qui fait rêver.",
];

/** Effets conseillés par profil (ids de la bibliothèque). */
export const FXP: [string, string][] = [
  ["zoom", "whoosh"],
  ["word", "ken"],
  ["hl", "jump"],
  ["emoji", "whoosh"],
  ["slow", "polaroid"],
  ["ken", "flash"],
];

export const RYTHME_LABEL = ["rapide", "équilibré", "doux et posé"];

export interface BrandColor {
  name: string;
  hex: string;
  role: string;
  part: number;
}
export interface BrandKit {
  colors: BrandColor[];
  title: string;
  text: string;
  mood: string[];
  sign: string;
  photo: string[];
  dos: string[];
  donts: string[];
}

/** Kits complets par profil (charte 7 pages, PRD §4.3 et §10.6). */
export const BK: BrandKit[] = [
  {
    colors: [
      { name: "Cerise", hex: "#6B0B0C", role: "signature", part: 10 },
      { name: "Crème", hex: "#FFF8CA", role: "fond", part: 60 },
      { name: "Cacao", hex: "#2D120D", role: "textes", part: 20 },
      { name: "Rose poudré", hex: "#C8A49F", role: "accent doux", part: 5 },
      { name: "Sable", hex: "#D8C4AC", role: "neutre", part: 5 },
    ],
    title: "Playfair Display",
    text: "DM Sans",
    mood: ["chaleureux", "raffiné", "intime", "ambitieux"],
    sign: "✦",
    photo: [
      "Lumière chaude : lampe, bougie, fin de journée",
      "Matières naturelles : bois, lin, céramique",
      "Plans serrés sur les mains, le carnet, la tasse",
      "Toujours une touche de rouge cerise dans le décor",
    ],
    dos: ["Beaucoup de crème, une touche de cerise", "Un mot en italique élégant dans chaque titre", "Des espaces vides : laisser respirer"],
    donts: ["Fonds noirs ou fluo", "Plus de 2 polices dans un visuel", "Le cerise en grand aplat partout"],
  },
  {
    colors: [
      { name: "Nude", hex: "#C8A49F", role: "signature", part: 10 },
      { name: "Lin", hex: "#F5EDE3", role: "fond", part: 60 },
      { name: "Taupe", hex: "#5B4636", role: "textes", part: 20 },
      { name: "Blush", hex: "#E8C7C0", role: "accent doux", part: 5 },
      { name: "Olive douce", hex: "#A7A58A", role: "neutre", part: 5 },
    ],
    title: "Cormorant Garamond",
    text: "Lato",
    mood: ["doux", "bienveillant", "délicat", "rassurant"],
    sign: "○",
    photo: [
      "Lumière naturelle douce, près d'une fenêtre",
      "Tons beiges et rosés, peau et textiles",
      "Gestes lents, plans posés",
      "Fleurs séchées, draps froissés, papier",
    ],
    dos: ["Des transitions lentes et des fondus", "Beaucoup de lin en fond", "Des textes courts, comme un murmure"],
    donts: ["Couleurs saturées", "Effets rapides ou bruyants", "Le noir pur"],
  },
  {
    colors: [
      { name: "Noir", hex: "#111111", role: "signature", part: 30 },
      { name: "Blanc", hex: "#FFFFFF", role: "fond", part: 55 },
      { name: "Gris perle", hex: "#9A9A9A", role: "textes secondaires", part: 5 },
      { name: "Greige", hex: "#D9D4CC", role: "neutre", part: 5 },
      { name: "Or doux", hex: "#B89A5E", role: "accent", part: 5 },
    ],
    title: "Bodoni Moda",
    text: "Inter",
    mood: ["chic", "précis", "assuré", "épuré"],
    sign: "—",
    photo: [
      "Contrastes nets, ombres franches",
      "Beaucoup d'espace vide autour du sujet",
      "Noir et blanc possible sur les plans forts",
      "Objets alignés, cadrages symétriques",
    ],
    dos: ["Un seul accent doré par visuel", "Des titres très grands, des textes très petits", "La symétrie"],
    donts: ["Plus de 3 couleurs", "Les emojis à répétition", "Les fonds chargés"],
  },
  {
    colors: [
      { name: "Rose bonbon", hex: "#FF5DA2", role: "signature", part: 25 },
      { name: "Jaune soleil", hex: "#FFE45C", role: "accent", part: 15 },
      { name: "Bleu électrique", hex: "#2B2BFF", role: "accent fort", part: 10 },
      { name: "Blanc", hex: "#FFFFFF", role: "fond", part: 40 },
      { name: "Encre", hex: "#1C1C3A", role: "textes", part: 10 },
    ],
    title: "Archivo Black",
    text: "Inter",
    mood: ["joyeux", "énergique", "spontané", "audacieux"],
    sign: "★",
    photo: [
      "Couleurs franches, lumière vive ou flash",
      "Fonds colorés unis",
      "Expressions, mouvements, rires",
      "Objets du quotidien détournés",
    ],
    dos: ["Des blocs de couleur francs", "Des titres en gros caractères", "Des emojis choisis, toujours les mêmes"],
    donts: ["Les tons ternes", "Les longues phrases", "Les transitions trop lentes"],
  },
  {
    colors: [
      { name: "Sauge", hex: "#4F6B4A", role: "signature", part: 15 },
      { name: "Lin naturel", hex: "#EDE6D6", role: "fond", part: 55 },
      { name: "Noisette", hex: "#B08A5A", role: "accent", part: 10 },
      { name: "Argile", hex: "#C97B5A", role: "accent doux", part: 5 },
      { name: "Forêt", hex: "#2B3326", role: "textes", part: 15 },
    ],
    title: "Fraunces",
    text: "Work Sans",
    mood: ["authentique", "simple", "vrai", "ancré"],
    sign: "❦",
    photo: [
      "Lumière du jour, sans filtre",
      "Plantes, bois, céramique, cuisine",
      "Coulisses, mains au travail",
      "Imperfections assumées",
    ],
    dos: ["Montrer les coulisses", "Des tons de terre et de vert", "Un texte qui parle comme toi"],
    donts: ["Le trop parfait", "Les néons et le plastique", "Les filtres lourds"],
  },
  {
    colors: [
      { name: "Océan", hex: "#1E4E79", role: "signature", part: 15 },
      { name: "Ciel", hex: "#CDE3E8", role: "accent doux", part: 20 },
      { name: "Sable clair", hex: "#F4F1EA", role: "fond", part: 45 },
      { name: "Corail doux", hex: "#E9967A", role: "accent", part: 5 },
      { name: "Nuit", hex: "#12263A", role: "textes", part: 15 },
    ],
    title: "Cormorant Garamond",
    text: "Nunito Sans",
    mood: ["libre", "serein", "lumineux", "inspirant"],
    sign: "〜",
    photo: [
      "Horizons, mer, ciel, grands espaces",
      "Lumière douce du matin",
      "Plans larges puis détails",
      "Bleus et sables, une touche de corail",
    ],
    dos: ["Des plans larges qui respirent", "Un zoom lent sur les paysages", "Des mots qui font voyager"],
    donts: ["Les couleurs criardes", "Les coupes trop rapides", "Les fonds sombres"],
  },
];

/** Police d'accent selon la famille f (charte). */
export const ACC: { family: string; style: string; weight: number }[] = [
  { family: "Instrument Serif", style: "italic", weight: 400 },
  { family: "Archivo Black", style: "normal", weight: 400 },
  { family: "Special Elite", style: "normal", weight: 400 },
  { family: "Dancing Script", style: "normal", weight: 600 },
];

export const BASE_FIELDS: { key: "quoi" | "pourquoi" | "cible" | "voix" | "objectif"; label: string; help?: string; ph: string }[] = [
  {
    key: "quoi",
    label: "De quoi tu parles sur tes réseaux ?",
    help: "En une ou deux phrases, comme à une amie.",
    ph: "Je montre comment je construis mon business en ligne, pas à pas.",
  },
  { key: "pourquoi", label: "Ce qui te pousse vraiment.", ph: "Je veux une vie plus libre, et montrer qu'on peut partir de zéro." },
  {
    key: "cible",
    label: "À qui tu parles",
    help: "Sa situation, ce qui la bloque, ce dont elle rêve.",
    ph: "Des femmes qui rêvent de se lancer mais ne savent pas par où commencer.",
  },
  { key: "voix", label: "Tes expressions à toi", ph: "tu sais quoi, pas à pas, on y va" },
  { key: "objectif", label: "Ton objectif pour les 3 prochains mois", ph: "Publier 3 vidéos par semaine sans y passer mes soirées." },
];
