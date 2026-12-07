// Valeurs par défaut de l'état, navigation, lexique et compte fictif.
import type { StudioState } from "@/types/studio";

export const STORAGE_KEY = "gwc_studio2";
export const SESSION_KEY = "gwc_session";

export const DEFAULTS: StudioState = {
  type: 0,
  pal: 0,
  c1: "",
  c2: "",
  c3: "",
  font: 0,
  font2: -1,
  sub: 0,
  rythme: 1,
  jamais: "",
  mots: "",
  mode: 0,
  fx: ["zoom"],
  opt: {},
  custom: [],
  styles: [],
  cur: "",
  brand: null,
  quiz: [[], [], [], [], []],
  bname: "",
  univAutre: "",
  b: {},
  prenom: "",
  mfName: "",
  mfGoogle: "",
  mfData: "",
  done: {},
  tab: 0,
  titre: "",
  sujet: "",
  cta: null,
  ctaLibre: "",
  broll: false,
  vtype: null,
  vform: 0,
  duree: 1,
  fmt: 0,
  ctype: 0,
  slides: 1,
  cstyle: 0,
  ctext: "",
  rt: "",
  rp: 0,
  rx: "",
  adj: [],
  adjKeep: false,
  chk: [],
  ctitre: "",
  cbg: 0,
  ctaT: 0,
  mot: "",
  dec: [0, 1, 2],
  ia: 0,
  sd: 1,
  isj: "",
  onboarding: { done: false, platforms: [] },
};

export interface Tab {
  href: string;
  label: string;
  done?: "brand" | "da" | "fx" | "vid";
  icon: string; // nom d'icône lucide
}

export const TABS: Tab[] = [
  { href: "/", label: "Accueil", icon: "home" },
  { href: "/branding", label: "Branding", done: "brand", icon: "sparkles" },
  { href: "/da", label: "Ta DA", done: "da", icon: "palette" },
  { href: "/effets", label: "Tes effets", done: "fx", icon: "wand" },
  { href: "/video", label: "Ma vidéo", done: "vid", icon: "clapperboard" },
  { href: "/publier", label: "Publier", icon: "send" },
  { href: "/idees", label: "Idées et scripts", icon: "lightbulb" },
  { href: "/guide", label: "Guide", icon: "book" },
];

export const STEP_CARDS = [
  { title: "Trouve ton branding", text: "5 questions en clics. Tu découvres tes couleurs, tes polices et ta façon de parler.", href: "/branding", key: "brand" as const },
  { title: "Choisis ta DA", text: "Tes sous-titres, ton rythme… Tu copies ta DA dans Claude une seule fois.", href: "/da", key: "da" as const },
  { title: "Choisis tes effets", text: "Regarde-les en mouvement, garde 2 ou 3 effets qui te ressemblent.", href: "/effets", key: "fx" as const },
  { title: "Prépare ta vidéo", text: "Ton accroche, ton message de montage, ta correction, ta checklist.", href: "/video", key: "vid" as const },
];

// Définitions réécrites (les textes exacts de l'original sont à reprendre).
export const LEXIQUE: [string, string][] = [
  ["Branding", "Ce qui fait qu'on te reconnaît : tes couleurs, tes polices, ta façon de parler."],
  ["DA (direction artistique)", "Les règles de style de tes vidéos : couleurs, police, sous-titres, rythme, effets."],
  ["Accroche", "La phrase des 3 premières secondes, celle qui donne envie de rester."],
  ["Rushs", "Tes vidéos brutes, telles que tu les as filmées, avant le montage."],
  ["B-roll", "Des petits plans d'illustration (café, ordi, rue, mains…) glissés par-dessus ta voix."],
];

/** Compte fictif pour la connexion simulée : n'importe quel e-mail, code affiché à l'écran. */
export const DEMO_CODE = "123456";
