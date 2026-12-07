// « Ton plan sur mesure » à partir des réponses de l'onboarding (règles simples, données fictives).
import type { StudioState } from "@/types/studio";
import { GOAL_LINE, LEVEL_TIP, RHYTHM } from "@/mock/onboarding";
import { STEP_CARDS } from "@/mock/studio";

export interface Plan {
  goal: string;
  rhythm: string;
  step: { title: string; text: string; href: string } | null;
  tip: string;
  claudeTip: string | null;
}

export function buildPlan(s: StudioState): Plan {
  const o = s.onboarding;
  const next = STEP_CARDS.find((c) => !s.done[c.key]) ?? null;
  let rhythm = RHYTHM[o.time ?? 0];
  // Débutante en montage et peu de temps : on reste à 1 vidéo par semaine.
  if (o.level === 0 && (o.time ?? 0) > 0) rhythm = RHYTHM[(o.time ?? 1) - 1];
  const claudeTip =
    o.claude === 0
      ? "Commence par « J'utilise Claude » : c'est le plus simple. Le Guide te montre tout en images."
      : o.claude === 2
        ? "Tu utilises Claude Code : choisis ce mode dans Ta DA pour récupérer ton CLAUDE.md et ton skill."
        : null;
  return { goal: GOAL_LINE[o.goal ?? 0] ?? GOAL_LINE[0], rhythm, step: next, tip: LEVEL_TIP[o.level ?? 0], claudeTip };
}
