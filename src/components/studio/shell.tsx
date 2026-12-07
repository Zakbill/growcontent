"use client";
// Cadre du studio : barre latérale (≥ 1024 px) ou navigation empilée, progression, garde de connexion.
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Check, Clapperboard, Home, Lightbulb, LogOut, Palette, RotateCcw, Send, Sparkles, Wand2 } from "lucide-react";
import { TABS } from "@/mock/studio";
import { clearSession, getSession, useStudio } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Mascot } from "./mascot";
import { ensureCustomFont } from "@/lib/fonts";

const ICONS = { home: Home, sparkles: Sparkles, palette: Palette, wand: Wand2, clapperboard: Clapperboard, send: Send, lightbulb: Lightbulb, book: BookOpen };

/** Chiffres en points (4 × 7), comme la maquette. */
const DIGITS: Record<string, string[]> = {
  "0": ["0110", "1001", "1001", "1001", "1001", "1001", "0110"],
  "1": ["0010", "0110", "0010", "0010", "0010", "0010", "0111"],
  "2": ["0110", "1001", "0001", "0010", "0100", "1000", "1111"],
  "5": ["1111", "1000", "1110", "0001", "0001", "1001", "0110"],
  "7": ["1111", "0001", "0010", "0010", "0100", "0100", "0100"],
};
export function DotNumber({ value, dot = 5 }: { value: number; dot?: number }) {
  return (
    <div className="flex items-end gap-2" aria-label={`${value} %`}>
      {String(value).split("").map((ch, i) => (
        <div key={i} className="grid shrink-0" style={{ gap: 2, gridTemplateColumns: `repeat(4, ${dot}px)`, gridAutoRows: `${dot}px` }}>
          {(DIGITS[ch] ?? DIGITS["0"]).join("").split("").map((v, j) => (
            <span key={j} className="block rounded-full" style={{ width: dot, height: dot, background: v === "1" ? "#fff" : "rgba(255,255,255,.18)" }} />
          ))}
        </div>
      ))}
      <span className="mb-0.5 text-[15px] font-semibold text-white/80">%</span>
    </div>
  );
}

function ProgressCard({ progress }: { progress: number }) {
  return (
    <div className="rounded-[24px] p-5 text-white" style={{ background: "linear-gradient(170deg,#5E5A8C,#7A5F7E 55%,#8C5A48)" }}>
      <p className="text-[13px] text-white/75">Ta progression</p>
      <div className="mt-3">
        <DotNumber value={progress * 25} dot={4} />
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/20">
        <div className="h-full rounded-full bg-white transition-all duration-500" style={{ width: `${progress * 25}%` }} />
      </div>
      <p className="mt-2 text-[13px] text-white/80">
        {progress} étape{progress > 1 ? "s" : ""} sur 4
      </p>
    </div>
  );
}

export function StudioShell({ children }: { children: ReactNode }) {
  const { s, ready, progress, reset, set } = useStudio();
  const path = usePathname();
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!getSession()) router.replace("/connexion");
    else if (!s.onboarding.done) router.replace("/bienvenue");
    else setAllowed(true);
  }, [ready, s.onboarding.done, router]);

  useEffect(() => {
    if (ready) ensureCustomFont(s);
  }, [ready, s.mfData, s.mfGoogle]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const i = TABS.findIndex((t) => t.href === path);
    if (i >= 0 && ready && s.tab !== i) set({ tab: i });
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, ready]);

  if (!allowed) return <div className="min-h-dvh" />;

  const logout = () => {
    clearSession();
    router.replace("/connexion");
  };

  return (
    <div className="relative min-h-dvh">
      <div className="halo pointer-events-none print:hidden fixed inset-x-0 top-0 h-[520px]" aria-hidden />
      <div className="relative mx-auto flex max-w-[1400px] flex-col gap-6 px-4 py-4 lg:flex-row lg:gap-8 lg:px-6 lg:py-6">
        {/* Barre latérale */}
        <aside className="print:hidden lg:sticky lg:top-6 lg:h-[calc(100dvh-48px)] lg:w-[260px] lg:shrink-0">
          <div className="glass flex h-full flex-col gap-5 rounded-[28px] p-4 lg:p-5">
            <Link href="/" className="flex items-center gap-3">
              <Mascot size={44} still />
              <div>
                <p className="text-[16px] leading-tight font-semibold tracking-[-0.02em]">
                  <em className="font-semibold text-bx not-italic">Grow</em>Content Studio
                </p>
                <p className="text-[12px] text-muted-foreground">par GroWithCarlita 🍒</p>
              </div>
            </Link>
            <p className="hidden text-[13px] leading-snug text-muted-foreground lg:block">
              Trouve ton branding, choisis ta DA et tes effets, et laisse Claude créer tes contenus.
            </p>
            <nav className="-mx-1 flex gap-1 overflow-x-auto pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:pb-0">
              {TABS.map((t) => {
                const Icon = ICONS[t.icon as keyof typeof ICONS];
                const on = path === t.href;
                const done = t.done && s.done[t.done];
                return (
                  <Link
                    key={t.href}
                    href={t.href}
                    className={cn(
                      "flex shrink-0 items-center gap-3 rounded-full px-3.5 py-2.5 text-[14px] font-medium transition",
                      on ? "bg-foreground text-white" : "text-[#3a3835] hover:bg-white/80",
                    )}
                  >
                    <Icon className="size-[18px]" strokeWidth={2} />
                    <span className="whitespace-nowrap">{t.label}</span>
                    {done && (
                      <span className={cn("ml-auto grid size-5 place-items-center rounded-full", on ? "bg-white/20" : "bg-[#E3F1E6] text-[#2F7A45]")}>
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto hidden lg:block">
              <ProgressCard progress={progress} />
            </div>
            <div className="hidden flex-col gap-1 text-[13px] text-muted-foreground lg:flex">
              <button onClick={reset} className="flex items-center gap-2 rounded-full px-2 py-1 text-left hover:text-foreground">
                <RotateCcw className="size-3.5" /> Recommencer à zéro
              </button>
              <button onClick={logout} className="flex items-center gap-2 rounded-full px-2 py-1 text-left hover:text-foreground">
                <LogOut className="size-3.5" /> Me déconnecter
              </button>
            </div>
          </div>
        </aside>

        <main key={path} className="enter min-w-0 flex-1 pb-16 lg:pt-6">
          {children}
          <div className="mt-12 flex flex-wrap gap-4 text-[13px] text-muted-foreground lg:hidden print:hidden">
            <span>
              Progression : {progress} étape{progress > 1 ? "s" : ""} sur 4
            </span>
            <button onClick={reset} className="underline">Recommencer à zéro</button>
            <button onClick={logout} className="underline">Me déconnecter</button>
          </div>
        </main>
      </div>
    </div>
  );
}
