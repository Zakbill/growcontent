// Onboarding guidé par la mascotte (demande de Zak, 7 déc. 2026) et règles du « plan sur mesure ».
// Règles simples en dur : à remplacer plus tard par une vraie logique (ou Claude) côté serveur.

export interface OnbQuestion {
  key: "goal" | "platforms" | "level" | "claude" | "time";
  bubble: string;
  multi?: boolean;
  options: string[];
}

export const ONBOARDING: OnbQuestion[] = [
  {
    key: "goal",
    bubble: "Coucou, moi c'est Cerise 🍒 Pour commencer : ton contenu, il sert surtout à quoi ?",
    options: ["Trouver des clientes", "Faire connaître ma marque", "Créer une communauté", "Partager ma passion", "Je ne sais pas encore"],
  },
  {
    key: "platforms",
    bubble: "Super. Tu publies où ? (plusieurs choix possibles)",
    multi: true,
    options: ["Instagram", "TikTok", "YouTube", "Pinterest", "LinkedIn", "Pas encore"],
  },
  {
    key: "level",
    bubble: "Et le montage vidéo, tu en es où ?",
    options: ["Jamais monté", "Je me débrouille", "Je suis à l'aise"],
  },
  {
    key: "claude",
    bubble: "Tu utilises déjà Claude ?",
    options: ["Jamais essayé", "Un peu, sur claude.ai", "Oui, j'utilise Claude Code"],
  },
  {
    key: "time",
    bubble: "Dernière question : combien de temps tu peux y consacrer par semaine ?",
    options: ["Moins d'1 heure", "1 à 3 heures", "Plus de 3 heures"],
  },
];

export const PREP_STEPS = [
  "Je regarde tes réponses",
  "Je choisis ton rythme de publication",
  "Je prépare ton parcours en 4 étapes",
  "Je règle tes messages pour Claude",
  "Ton studio est prêt",
];

/** Rythme conseillé selon le temps disponible. */
export const RHYTHM = ["1 vidéo par semaine", "2 vidéos par semaine", "3 vidéos par semaine"];

/** Conseil selon le niveau en montage. */
export const LEVEL_TIP = [
  "Tu n'as rien à monter toi-même : choisis seulement 2 effets faciles, Claude s'occupe du reste.",
  "Garde 2 ou 3 effets maximum : c'est la répétition qui rend ton style reconnaissable.",
  "Passe à Claude Code : tes dossiers et ton skill de montage te feront gagner encore plus de temps.",
];

/** Phrase objectif affichée sur la carte « Ton plan sur mesure ». */
export const GOAL_LINE = [
  "Attirer des clientes avec des vidéos qui montrent ton savoir-faire.",
  "Faire reconnaître ta marque au premier coup d'œil.",
  "Créer une communauté qui revient pour toi.",
  "Partager ta passion, avec plaisir et régularité.",
  "Tester des formats pour trouver ce qui te plaît.",
];
