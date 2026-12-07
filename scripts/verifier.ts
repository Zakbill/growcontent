// Vérifie la logique contre les critères d'acceptation du PRD (§12.3). Lancer : npx tsx scripts/verifier.ts
import { scoreQuiz } from "@/lib/quiz";
import { NAMES, FXP } from "@/mock/branding";
import { FONTS } from "@/mock/da";
import { EFFECTS } from "@/mock/effects";
import { DEFAULTS } from "@/mock/studio";
import { genPal, normHex } from "@/lib/colors";
import { daForClaude, montageMessage, carrouselMessage, ajusterMessage, correctionMessage, exportDA } from "@/lib/messages";
import type { StudioState } from "@/types/studio";

let ok = 0, ko = 0;
const t = (name: string, cond: boolean, info?: unknown) => { cond ? ok++ : ko++; console.log(`${cond ? "✓" : "✗"} ${name}${!cond && info !== undefined ? " → " + JSON.stringify(info) : ""}`); };

const r1 = scoreQuiz([[0, 1, 2], [4], [1], [0], [0]], "");
t("Quiz 1 → Élégante & chaleureuse", NAMES[r1.p] === "Élégante & chaleureuse", r1);
t("Quiz 1 → police éditoriale élégante (Instrument Serif)", FONTS[r1.f].startsWith("Instrument Serif"));
t("Quiz 1 → rythme équilibré", r1.r === 1);
t("Quiz 1 → effets zoom + whoosh", FXP[r1.p].join() === "zoom,whoosh");
const r2 = scoreQuiz([[3, 11, 7], [6], [2], [3], [3]], "");
t("Quiz 2 → Pop & pétillante", NAMES[r2.p] === "Pop & pétillante", r2);
t("Quiz 2 → gras condensé (Anton)", FONTS[r2.f].startsWith("Anton"));
t("Quiz 2 → rythme rapide", r2.r === 0);

t("Hex 6b0b0c → #6B0B0C", normHex("6b0b0c") === "#6B0B0C");
const gp = genPal("#6B0B0C");
t("genPal → 6 propositions, 5e blanc/noir", gp.length === 6 && gp[4][1] === "#FFFFFF" && gp[4][2] === "#111111");

const S: StudioState = structuredClone(DEFAULTS);
console.log("\n--- DA par défaut (mode Claude) ---\n" + daForClaude(S) + "\n");
t("Effets : bibliothèque", EFFECTS.length > 0, EFFECTS.length);
console.log(`  (${EFFECTS.length} effets dans le tableau du PRD)`);

for (const mode of [0, 1] as const) for (const vtype of [0, 1, 2]) for (const broll of [false, true]) {
  const m = montageMessage({ ...S, mode, vtype, broll });
  t(`Montage mode ${mode} type ${vtype} broll ${broll}`, m.includes("Sans musique") && (mode === 1 ? !m.startsWith("Voici") : m.startsWith("Voici")));
}
t("Carrousel 4:5 (1080 × 1350)", carrouselMessage({ ...S, ctype: 1 }).includes("vertical 4:5 (1080 × 1350)"));
t("Ajuster vide", ajusterMessage(S) === "Coche au moins un ajustement.");
t("Ajuster + garder (Claude Code)", ajusterMessage({ ...S, mode: 1, adj: [0], adjKeep: true }).includes("mon CLAUDE.md et à mon skill de montage"));
t("Correction", correctionMessage({ ...S, rt: "0:12", rp: 0 }).startsWith("À 0:12 : un mot est coupé."));
const two: StudioState = { ...S, styles: [{ name: "A", data: { ...S } }, { name: "B", data: { ...S, pal: 2 } }], cur: "A" };
t("2 styles → DA multi-styles", exportDA(two).startsWith("Voici mes styles de montage."));
t("2 styles → montage cite le style", montageMessage(two).includes("Utilise mon style « A »."));
console.log(`\n${ok} OK, ${ko} en échec`);
process.exit(ko ? 1 : 0);
