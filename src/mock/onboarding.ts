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
    bubble: "Coucou, moi c'est Cerise 🍒 Qu'est-ce que tu veux que ton contenu t'apporte ?",
    options: ["Me faire connaître", "Vendre mon offre", "Créer une communauté", "Gagner du temps"],
  },
  {
    key: "platforms",
    bubble: "Où publies-tu ? (plusieurs choix possibles)",
    multi: true,
    options: ["Instagram", "TikTok", "YouTube Shorts", "Pas encore commencé"],
  },
  {
    key: "level",
    bubble: "Où en es-tu en montage ?",
    options: ["Jamais monté", "CapCut", "À l'aise"],
  },
  {
    key: "claude",
    bubble: "Tu utilises déjà Claude ?",
    options: ["Jamais", "Claude", "Claude Code"],
  },
  {
    key: "time",
    bubble: "Dernière question : combien de temps par semaine pour ton contenu ?",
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
  "Tu connais CapCut : ici, Claude monte à ta place. Garde 2 ou 3 effets maximum, c'est la répétition qui rend ton style reconnaissable.",
  "Passe à Claude Code : tes dossiers et ton skill de montage te feront gagner encore plus de temps.",
];

/** Phrase objectif affichée sur la carte « Ton plan sur mesure ». */
export const GOAL_LINE = [
  "Te faire connaître : des vidéos régulières qui montrent qui tu es.",
  "Vendre ton offre : des vidéos qui montrent ton savoir-faire et mènent à ton offre.",
  "Créer une communauté qui revient pour toi.",
  "Gagner du temps : un studio qui prépare tout, Claude qui monte.",
];
