// Tous les messages générés pour Claude / Claude Code (PRD §4 à §10).
// Fonctions pures : elles prennent l'état et renvoient du texte. Faciles à tester.
import type { StudioState, SavedStyle } from "@/types/studio";
import { PAL, FONTS, FONT_CHOICES, SUBS, RYTHMES, TYPES, RYTHME_SKILL, DEFAULT_COLORS } from "@/mock/da";
import { EFFECTS, type Effect } from "@/mock/effects";
import { NAMES, BK } from "@/mock/branding";
import {
  VFORM_PHRASE, DUREES, FORMATS, SLIDES, CSTYLES, CTAS, PROBLEMES, AJUSTEMENTS,
  CTA_T, DEC, ANGLES, SCRIPT_DUREES,
} from "@/mock/video";

type DaLike = Pick<StudioState, "type" | "pal" | "font" | "font2" | "sub" | "rythme" | "jamais" | "c1" | "c2" | "c3" | "fx" | "opt" | "mots"> & {
  mfName?: string;
  custom?: StudioState["custom"];
};

/** Couleurs actives [signature, fond, texte]. */
export function colorsOf(s: Pick<StudioState, "pal" | "c1" | "c2" | "c3">): [string, string, string] {
  if (s.pal >= 0 && PAL[s.pal]) return PAL[s.pal].colors;
  return [s.c1 || DEFAULT_COLORS[0], s.c2 || DEFAULT_COLORS[1], s.c3 || DEFAULT_COLORS[2]];
}

export function fontName(font: number, mfName?: string): string {
  return font === 8 ? `Ma police : ${mfName || "ma police"}` : FONTS[font];
}

export function textFontName(i: number): string {
  return i < 0 ? "Inter (simple et lisible)" : FONT_CHOICES[i].family;
}

export function allEffects(custom: StudioState["custom"] = []): Effect[] {
  return [...EFFECTS, ...custom];
}

export function activeEffects(s: { fx: string[]; custom?: StudioState["custom"] }): Effect[] {
  const all = allEffects(s.custom);
  return s.fx.map((id) => all.find((e) => e.id === id)).filter((e): e is Effect => !!e);
}

export function effectRule(e: Effect, opt: StudioState["opt"]): string {
  return e.p.replace("{x}", opt.emoji || "🍒");
}

/** Liste à puces des règles DA (PRD §5.4). */
export function rules(s: DaLike): string {
  const [c1, c2, c3] = colorsOf(s);
  const palName = s.pal >= 0 ? PAL[s.pal].name : "mes couleurs";
  const lines = [
    `Type de vidéo le plus fréquent : ${TYPES[s.type]}`,
    `Couleurs (${palName}) : ${c1}, ${c2}, ${c3}. Texte principal en ${c2}, mot-clé en ${c1}.`,
    `Polices : titre en ${fontName(s.font, s.mfName)}, texte en ${textFontName(s.font2 ?? -1)}`,
    `Sous-titres : ${SUBS[s.sub]}`,
    `Rythme : ${RYTHMES[s.rythme]}`,
  ];
  if (s.mots) lines.push(`Mon style en 3 mots : ${s.mots}`);
  lines.push(`Jamais : ${s.jamais.trim() || "rien de criard, pas de transitions qui tournent"}`);
  lines.push("Pas de musique : je l'ajoute moi-même dans Instagram ou TikTok.");
  lines.push("Technique : ne coupe jamais au milieu d'un mot ; si je répète une phrase, garde la dernière ; sous-titres sans faute.");
  const fx = activeEffects(s);
  const fxLines = fx.length ? fx.map((e) => `- ${e.n} : ${effectRule(e, s.opt)}`) : ["- Aucun effet : un montage simple et propre."];
  return lines.map((l) => `- ${l}`).join("\n") + "\nEffets :\n" + fxLines.join("\n");
}

export function daText(s: StudioState): string {
  const head = s.cur ? `Mon style « ${s.cur} » :` : "Ma DA :";
  return `${head}\n${rules(s)}`;
}

function styleText(st: SavedStyle, s: StudioState): string {
  return `Mon style « ${st.name} » :\n${rules({ ...st.data, mfName: s.mfName, custom: s.custom })}`;
}

export function allStyles(s: StudioState): string {
  return (
    "Voici mes styles de montage. Quand je t'envoie une vidéo, je te dis quel style utiliser. Si je ne dis rien, utilise le premier.\n\n" +
    s.styles.map((st) => styleText(st, s)).join("\n\n")
  );
}

/** DA exportée : multi-styles dès 2 styles enregistrés. */
export function exportDA(s: StudioState): string {
  return s.styles.length >= 2 ? allStyles(s) : daText(s);
}

export const daForClaude = (s: StudioState) => `Voici ma DA pour toutes mes vidéos. Respecte-la à chaque montage.\n\n${exportDA(s)}`;
export const daUpdateClaude = (s: StudioState) =>
  `Ma DA a changé. Oublie l'ancienne version et utilise uniquement celle-ci pour toutes mes prochaines vidéos. Dis-moi en 3 lignes ce qui a changé.\n\n${exportDA(s)}`;
export const daUpdateCode = (s: StudioState) =>
  `Ma DA a changé. Mets à jour mon CLAUDE.md et mon skill de montage avec la nouvelle DA ci-dessous. Garde les règles que j'ai ajoutées après mes corrections. Dis-moi en 3 lignes ce qui a changé.\n\n${exportDA(s)}`;

export function claudeMd(s: StudioState): string {
  return `# Ma marque · mon monteur vidéo

Tu es mon monteur vidéo. Tu montes mes vidéos avec ma DA, sans que j'aie à la répéter.

## Mes dossiers
- 01_vision, 02_charte : qui je suis
- 03_inspirations : mes captures (Pinterest, réseaux) et idées de style
- 04_rushes : mes vidéos à monter, une par sous-dossier
- 05_videos_finies : les vidéos montées
- 06_scripts : mes scripts
- 07_banque_broll : mes plans réutilisables (café, ordi, rue, mains…). Pioche dedans pour illustrer mes face cam quand je te le demande.
- 08_sons : mes bruitages (whoosh, clavier, pop…), libres de droits.

## Ma DA
${exportDA(s)}

## Comment on travaille
- Regarde 03_inspirations pour t'inspirer du style, sans copier.
- Montre-moi toujours un aperçu avant la version finale.
- Quand je te corrige, ajoute une règle d'une ligne ici pour que ça n'arrive plus.
`;
}

export function skillMd(s: StudioState): string {
  return `---
name: montage
description: Monte mes vidéos avec ma DA et mes effets. À utiliser dès que je parle de monter une vidéo, de rushs, de B-roll, de sous-titres, d'accroche, d'effet ou de retouche.
---

# Monter une vidéo avec ma DA

1. Prends la vidéo (ou les plans) dans 04_rushes.
2. ${RYTHME_SKILL[s.rythme]}
3. Ajoute l'accroche au début, avec ma police et mes couleurs.
4. Sous-titres : ${SUBS[s.sub]}.
5. Si je demande des B-rolls : choisis dans 07_banque_broll les plans qui illustrent ce que je dis, 2 à 3 secondes chacun, par-dessus ma voix.
6. Applique mes effets (ci-dessous), sans en ajouter d'autres.
7. Pas de musique.
8. Montre-moi un aperçu, puis range la version finale dans 05_videos_finies.

## Si c'est une vidéo lifestyle
Choisis les plus beaux moments de chaque plan, enchaîne des plans courts, texte à l'écran avec ma police.

## Ma DA
${exportDA(s)}
`;
}

// ---------- Branding ----------

export function baseText(s: StudioState): string {
  const v = (x: string | undefined, d = "[à compléter]") => (x && x.trim()) || d;
  return `Qui je suis (garde-le en mémoire pour tout ce qu'on fait ensemble)

Mon sujet : ${v(s.b.quoi)}
Pourquoi je le fais : ${v(s.b.pourquoi)}
À qui je parle : ${v(s.b.cible)}
Mon style en 3 mots : ${v(s.mots, "[fais le quiz branding]")}
Mes expressions : ${v(s.b.voix)}
Ce que je ne veux jamais : ${v(s.jamais, "des promesses de résultat, du jargon")}
Mon objectif sur 3 mois : ${v(s.b.objectif)}

Comment tu m'aides :
- Tu écris toujours avec mon ton et mes mots, jamais de façon générique.
- Tu parles à ma cible, avec des phrases courtes et simples.
- Si une demande va contre ce que je ne veux jamais, tu me le signales.
- Quand tu n'es pas sûr, tu me poses une question avant d'écrire.`;
}

export function brandingMessage(s: StudioState): string {
  if (!s.brand) return "";
  const { p, f, words, univ } = s.brand;
  const hex = BK[p].colors.map((c) => c.hex).join(", ");
  return `Voici mon branding : ${NAMES[p]}. Mes 3 mots : ${words.join(", ")}. Mon univers : ${univ}. Mes couleurs : ${hex}. Mes polices : ${FONTS[f]}. Pose-moi 5 questions, une à la fois, pour l'affiner : à qui je parle, ce que je veux qu'on retienne de moi, ce que je ne veux jamais montrer. Puis écris ma charte en une page : couleurs, polices, ton, 5 accroches dans mon style.`;
}

// ---------- Effets ----------

export function effetVuMessage(desc: string): string {
  const d = desc.trim();
  return `Voici une capture (ou une vidéo) d'un effet que j'aime${d ? ` : ${d}` : ""}. 1. Décris-moi l'effet simplement : ce qui bouge, comment, à quel moment. 2. Dis-moi si tu peux le refaire sur mes vidéos, ou une version proche. 3. Adapte-le à ma DA (mes couleurs, ma police), sans copier le contenu de la vidéo. 4. Termine par une règle d'une ligne qui décrit cet effet, que je pourrai ajouter à ma DA.`;
}

// ---------- Ma vidéo ----------

const vtypeOf = (s: StudioState) => s.vtype ?? s.type;
const code = (s: StudioState) => s.mode === 1;

export function montageSrc(s: StudioState): string {
  const life = vtypeOf(s) === 2;
  if (code(s)) return life ? "les plans du dossier [nom] dans 04_rushes" : "la vidéo [nom] dans 04_rushes";
  return life ? "mes plans (je les ajoute tous ici)" : "ma vidéo";
}

export function montageMessage(s: StudioState): string {
  if (s.ctype === 1) return carrouselMessage(s);
  const src = montageSrc(s);
  const vt = vtypeOf(s);
  let body: string;
  if (vt === 0) body = code(s) ? `Monte ${src} avec ma DA : coupe les blancs, ajoute mes sous-titres et mes effets.` : "Monte ma vidéo face cam avec ma DA : coupe les blancs, ajoute mes sous-titres et mes effets.";
  else if (vt === 1) {
    const what = s.sub === 3 ? "ajoute mon texte à l'écran" : "ajoute mes sous-titres";
    body = `Monte ${code(s) ? src : "ma vidéo"} avec ma DA. C'est une vidéo sans visage (mains, écran ou objets) : ${what} et mes effets, et garde les gestes bien visibles.`;
  } else
    body = `Monte ${code(s) ? src : "mes plans"} en vidéo lifestyle avec ma DA : choisis les plus beaux moments de chaque plan, enchaîne des plans courts et rythmés, ajoute mon texte à l'écran et mes effets.`;
  const parts: string[] = [];
  if (!code(s)) parts.push(`Voici ${src}.`);
  parts.push(body);
  if (VFORM_PHRASE[s.vform]) parts.push(VFORM_PHRASE[s.vform]);
  if (s.styles.length >= 2 && s.cur) parts.push(`Utilise mon style « ${s.cur} ».`);
  if (s.broll)
    parts.push(
      code(s)
        ? "Ajoute 2 ou 3 B-rolls de 07_banque_broll par-dessus ma voix, quand ils illustrent ce que je dis."
        : "J'ajoute aussi des B-rolls (mes plans d'illustration) : glisse-les par-dessus ma voix, 2 à 3 secondes chacun, quand ils illustrent ce que je dis.",
    );
  parts.push(
    `Durée : ${DUREES[s.duree]}. Format : ${FORMATS[s.fmt]}. Accroche au début : « ${s.titre.trim() || "[ton accroche]"} » Sans musique. Montre-moi un aperçu avant la version finale.`,
  );
  return parts.join("\n");
}

function ctaText(s: StudioState): string {
  if (s.cta === null || s.cta === undefined) return "";
  if (s.cta === 5) return s.ctaLibre.trim();
  return CTAS[s.cta].toLowerCase();
}

export function carrouselMessage(s: StudioState): string {
  const style = s.styles.length >= 2 && s.cur ? ` Utilise mon style « ${s.cur} ».` : "";
  const cta = ctaText(s);
  return `Crée un carrousel avec ma DA (mes couleurs, mes polices, mon ton).${style} Sujet : ${s.ctext.trim() || "[ton sujet ou ton texte]"} Nombre de slides : ${SLIDES[s.slides]}. Style des slides : ${CSTYLES[s.cstyle]}${s.cstyle === 1 ? " (j'ajoute mes photos)" : ""}. Slide 1 : mon accroche « ${s.titre.trim() || "[ton accroche]"} », en grand. Une idée par slide, des phrases courtes, la même mise en page sur chaque slide. Dernière slide : une seule action${cta ? ` : « ${cta} »` : ""}. Format : vertical 4:5 (1080 × 1350). Pas de promesse ni de chiffre inventé. Montre-moi d'abord le texte de chaque slide, puis crée les images${code(s) ? " et range-les dans 05_videos_finies/[nom du carrousel]" : ""}.`;
}

export function montageConsigne(s: StudioState): string {
  if (code(s)) return "Dans Claude Code, ouvre ton dossier de marque et envoie ce message.";
  if (s.ctype === 1) return `Dans ton projet Claude, colle ce message${s.cstyle === 1 ? " avec tes photos" : ""}, envoie.`;
  if (vtypeOf(s) === 2) return "Dans ton projet Claude, ajoute tous tes plans, colle ce message, envoie.";
  return `Dans ton projet Claude, ajoute ta vidéo${s.broll ? " et tes B-rolls" : ""}, colle ce message, envoie.`;
}

export function accrochesMessage(s: StudioState): string {
  const src = code(s) ? "Regarde la vidéo [nom] dans 04_rushes" : "Voici ma vidéo";
  return `${src} : écoute ce que je dis.${s.sujet.trim() ? ` Le sujet : ${s.sujet.trim()}.` : ""} Propose-moi 10 accroches pour le début, dans mon style${s.mots ? ` (${s.mots})` : ""}, tirées de mes propres mots quand c'est possible : courtes, qui donnent envie de rester, sans promesse de résultat ni chiffre inventé. Dis-moi laquelle tu choisirais et pourquoi.`;
}

export function correctionMessage(s: StudioState): string {
  return `À ${s.rt.trim() || "[0:12]"} : ${PROBLEMES[s.rp].toLowerCase()}${s.rx.trim() ? ` (${s.rx.trim()})` : ""}. Corrige seulement ça, ne touche pas au reste. Puis écris une règle d'une ligne ${code(s) ? "dans mon CLAUDE.md" : "à ajouter à ma DA"} pour que ça n'arrive plus.`;
}

export function ajusterMessage(s: StudioState): string {
  if (!s.adj.length) return "Coche au moins un ajustement.";
  const lines = s.adj.map((i) => `- ${AJUSTEMENTS[i][1]}`).join("\n");
  const keep = s.adjKeep
    ? ` Ensuite, ajoute ces changements à ${code(s) ? "mon CLAUDE.md et à mon skill de montage" : "ma DA"} pour toutes mes prochaines vidéos, et dis-moi ce que tu as ajouté.`
    : "";
  return `Sur ${code(s) ? "la dernière vidéo montée" : "cette vidéo"}, ajuste l'ensemble :\n${lines}\nNe touche pas au reste. Montre-moi un aperçu.${keep}`;
}

// ---------- Publier ----------

export function coverTitle(s: StudioState): string {
  return s.ctitre.trim() || s.titre.trim() || "Ton titre ici";
}

export function couvertureMessage(s: StudioState): string {
  const [c1, c2] = colorsOf(s);
  const fond = [
    "choisis la plus belle image de ma vidéo, nette, où l'on me voit bien (ou le plus beau plan)",
    `un aplat de ma couleur principale ${c1}`,
    `mon fond clair ${c2}, texte en ${c1}`,
  ][s.cbg];
  return `Crée la couverture de ${code(s) ? "cette vidéo" : "ma vidéo"} au format vertical 9:16, avec ma DA. Fond : ${fond}. Titre : « ${coverTitle(s)} », en grand, avec ma police, un seul mot en accent. Garde le texte au centre, loin des bords (il ne doit pas être caché par l'interface d'Instagram). Donne-moi l'image en PNG.`;
}

export function legendeMessage(s: StudioState): string {
  const action = s.ctaT === 0 ? `commente « ${s.mot.trim().toUpperCase() || "MOT-CLÉ"} » pour recevoir [ce que tu envoies]` : CTA_T[s.ctaT].toLowerCase();
  return `Écris la légende de ${code(s) ? "la dernière vidéo que tu as montée" : "la vidéo que tu viens de monter"}. Pars de ce que je dis dans la vidéo (mes mots, mon sujet, mon histoire) : ne me redemande pas le sujet.${s.sujet.trim() ? ` Pour info, le sujet : ${s.sujet.trim()}.` : ""}
- Première ligne : une phrase qui accroche et donne envie de cliquer sur « plus ».
- Ensuite : 3 à 5 lignes courtes, dans mon ton${s.mots ? ` (${s.mots})` : ""}, qui prolongent la vidéo sans la répéter mot pour mot.
- Une seule action à la fin : ${action}.
- Glisse naturellement 3 ou 4 mots-clés que ma cible tape dans la recherche, et ajoute 3 à 5 hashtags précis (pas de hashtags géants).
- Pas de promesse de résultat, pas de chiffre inventé, ne change pas le sens de mes paroles.
Propose-moi 2 versions : une courte, une plus longue.`;
}

export function declinaisonsMessage(s: StudioState): string {
  const src = code(s) ? "la vidéo finie dans 05_videos_finies" : "ma vidéo montée";
  const lines = s.dec.length ? [...s.dec].sort().map((i) => `- ${DEC[i][0]} : ${DEC[i][1]}`).join("\n") : "- [coche au moins un format]";
  return `À partir de ${src}, prépare-moi :\n${lines}\nGarde ma DA partout. Donne-moi chaque fichier séparément, avec son texte.`;
}

// ---------- Idées ----------

export function ideesMessage(s: StudioState): string {
  return `Propose-moi 10 idées de vidéos courtes sur l'angle « ${ANGLES[s.ia]} ». Pars de ma base (mon sujet, ma cible, mon ton)${s.b.cible?.trim() ? ` : je parle à ${s.b.cible.trim()}` : ""}. Pour chaque idée : un titre en une ligne, l'accroche à dire dans les 3 premières secondes, et pourquoi ma cible va s'arrêter dessus. Des idées simples à filmer seule, avec mon téléphone. Pas de promesse de résultat.`;
}

export function scriptMessage(s: StudioState): string {
  return `Écris le script de ma vidéo face caméra : « ${s.isj.trim() || "[ton idée]"} ». Durée : ${SCRIPT_DUREES[s.sd]}, à lire à voix haute.
- Une accroche forte dans les 3 premières secondes, qui parle à ma cible.
- Des phrases courtes, avec mes mots et mon ton (voir ma base).
- Une seule idée par phrase, pour que je puisse couper facilement.
- Une seule action à la fin.
Donne-moi aussi le texte à écrire à l'écran au début, en 6 mots maximum.`;
}

export const RANGE_DOSSIER = `Range mon dossier « Mon contenu ».
Crée ces 5 sous-dossiers s'ils n'existent pas : 01 Vidéos brutes, 02 B-roll, 03 Inspirations, 04 Logo et polices, 05 Vidéos finies.
Place chaque fichier dans le bon dossier :
- mes vidéos filmées face caméra ou en voix off : 01 Vidéos brutes
- les petits plans d'illustration (objets, lieux, mains, ambiance) : 02 B-roll
- tout ce qui vient d'ailleurs et m'inspire (captures Pinterest, Reels, TikTok, moodboards) : 03 Inspirations
- logo, polices, palettes : 04 Logo et polices
Renomme les fichiers avec un nom clair (ex. broll-cafe-matin.mov).
Si tu hésites pour un fichier, demande-moi avant de le déplacer. Ne supprime rien.
À la fin, montre-moi ce que tu as rangé.`;
