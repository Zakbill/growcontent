"use client";
// État global du studio, gardé dans localStorage (clé gwc_studio2, PRD §2).
// Point unique à remplacer quand on branchera Supabase : load() / persist().
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { DoneKey, StudioState } from "@/types/studio";
import { DEFAULTS, STORAGE_KEY, SESSION_KEY } from "@/mock/studio";

function load(): StudioState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const saved = JSON.parse(raw) as Partial<StudioState>;
    const s: StudioState = { ...structuredClone(DEFAULTS), ...saved };
    // tableaux corrompus → défauts
    for (const k of ["fx", "custom", "styles", "adj", "chk", "dec"] as const) {
      if (!Array.isArray(s[k])) (s as unknown as Record<string, unknown>)[k] = structuredClone(DEFAULTS[k]);
    }
    if (!Array.isArray(s.quiz) || s.quiz.length !== 5) s.quiz = structuredClone(DEFAULTS.quiz);
    if (!s.onboarding || typeof s.onboarding !== "object") s.onboarding = structuredClone(DEFAULTS.onboarding);
    if (!Array.isArray(s.onboarding.platforms)) s.onboarding.platforms = [];
    if (!s.b || typeof s.b !== "object") s.b = {};
    if (!s.done || typeof s.done !== "object") s.done = {};
    if (!s.opt || typeof s.opt !== "object") s.opt = {};
    return s;
  } catch {
    return structuredClone(DEFAULTS);
  }
}

function persist(s: StudioState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...s, _t: Date.now() }));
  } catch {
    /* stockage plein ou bloqué : on continue sans sauvegarde */
  }
}

interface Ctx {
  s: StudioState;
  ready: boolean;
  set: (patch: Partial<StudioState> | ((s: StudioState) => Partial<StudioState>)) => void;
  markDone: (k: DoneKey) => void;
  reset: () => void;
  progress: number; // 0–4
}

const StudioCtx = createContext<Ctx | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<StudioState>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const first = useRef(true);

  useEffect(() => {
    setS(load());
    setReady(true);
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (ready) persist(s);
  }, [s, ready]);

  const set = useCallback<Ctx["set"]>((patch) => {
    setS((prev) => ({ ...prev, ...(typeof patch === "function" ? patch(prev) : patch) }));
  }, []);
  const markDone = useCallback((k: DoneKey) => setS((prev) => (prev.done[k] ? prev : { ...prev, done: { ...prev.done, [k]: true } })), []);
  const reset = useCallback(() => {
    if (!confirm("Tout effacer et recommencer ?")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    location.href = "/";
  }, []);

  const progress = (["brand", "da", "fx", "vid"] as const).filter((k) => s.done[k]).length;
  const value = useMemo(() => ({ s, ready, set, markDone, reset, progress }), [s, ready, set, markDone, reset, progress]);
  return <StudioCtx.Provider value={value}>{children}</StudioCtx.Provider>;
}

export function useStudio() {
  const c = useContext(StudioCtx);
  if (!c) throw new Error("useStudio hors StudioProvider");
  return c;
}

// ---------- Connexion simulée ----------
export interface Session {
  email: string;
  at: number;
}
export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}
export function setSession(email: string) {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email, at: Date.now() }));
  } catch {}
}
export function clearSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch {}
}
