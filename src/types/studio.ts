// Modèle de données du studio (PRD §10.1). Tout l'état tient dans un seul objet,
// gardé dans le navigateur sous la clé `gwc_studio2`. Quand on branchera Supabase,
// c'est cet objet qu'on enregistrera (une ligne par utilisatrice).

export type DoneKey = "brand" | "da" | "fx" | "vid" | "base" | "cov";
export type Mode = 0 | 1; // 0 = Claude, 1 = Claude Code

export interface BrandResult {
  p: number; // profil palette 0–5
  f: number; // famille de police 0–3
  r: number; // rythme 0–2
  words: string[];
  univ: string;
}

export interface Base {
  quoi?: string;
  pourquoi?: string;
  cible?: string;
  voix?: string;
  objectif?: string;
}

/** Clés copiées dans un « style enregistré ». */
export const STYLE_KEYS = ["type", "pal", "font", "font2", "sub", "rythme", "jamais", "c1", "c2", "c3", "fx", "opt", "mots"] as const;
export type StyleKey = (typeof STYLE_KEYS)[number];
export interface SavedStyle {
  name: string;
  data: Pick<StudioState, StyleKey>;
}

export interface CustomEffect {
  id: string;
  c: "Mes trouvailles";
  n: string;
  d: string;
  t: string;
  lv: "Perso";
  p: string;
}

export interface Onboarding {
  done: boolean;
  goal?: number;
  platforms: number[];
  level?: number;
  claude?: number;
  time?: number;
  at?: number;
}

export interface StudioState {
  // DA
  type: number;
  pal: number; // -1 = couleurs perso
  c1: string;
  c2: string;
  c3: string;
  font: number;
  font2: number; // police de texte (-1 = Inter)
  sub: number;
  rythme: number;
  jamais: string;
  mots: string;
  mode: Mode;
  fx: string[];
  opt: { emoji?: string };
  custom: CustomEffect[];
  styles: SavedStyle[];
  cur: string;
  // Branding
  brand: BrandResult | null;
  quiz: number[][]; // réponses en cours du quiz (index d'options par question)
  bname: string;
  univAutre: string;
  b: Base;
  prenom: string;
  // Police perso
  mfName: string;
  mfGoogle: string;
  mfData: string;
  // Progression
  done: Partial<Record<DoneKey, boolean>>;
  tab: number;
  // Ma vidéo
  titre: string;
  sujet: string;
  cta: number | null;
  ctaLibre: string;
  broll: boolean;
  vtype: number | null;
  vform: number;
  duree: number;
  fmt: number;
  ctype: number;
  slides: number;
  cstyle: number;
  ctext: string;
  rt: string;
  rp: number;
  rx: string;
  adj: number[];
  adjKeep: boolean;
  chk: number[];
  // Publier
  ctitre: string;
  cbg: number;
  ctaT: number;
  mot: string;
  dec: number[];
  // Idées
  ia: number;
  sd: number;
  isj: string;
  // Onboarding (ajout Zak, 7 déc. 2026)
  onboarding: Onboarding;
  _t?: number;
}
