// Scoring du quiz branding (PRD §4.1).
import { QUIZ, UNIV_AUTRE } from "@/mock/branding";
import type { BrandResult } from "@/types/studio";

const argmax = (a: number[]) => a.reduce((best, v, i) => (v > a[best] ? i : best), 0);

export function quizComplete(answers: number[][]): boolean {
  return QUIZ.every((q, i) => (answers[i]?.length ?? 0) > 0 && (q.max === 1 || answers[i].length >= 1));
}

export function scoreQuiz(answers: number[][], univAutre: string): BrandResult {
  const sp = [0, 0, 0, 0, 0, 0];
  const sf = [0, 0, 0, 0];
  let r = 1;
  QUIZ.forEach((q, qi) => {
    for (const oi of answers[qi] ?? []) {
      const o = q.options[oi];
      if (o.p !== undefined) sp[o.p] += q.w;
      if (o.f !== undefined) sf[o.f] += q.w;
      if (o.r !== undefined) r = o.r;
    }
  });
  const words = (answers[0] ?? []).map((i) => QUIZ[0].options[i].label.toLowerCase());
  const u = answers[1]?.[0];
  const univ = u === UNIV_AUTRE ? univAutre.trim() || "autre" : u !== undefined ? QUIZ[1].options[u].label : "";
  return { p: argmax(sp), f: argmax(sf), r, words, univ };
}
