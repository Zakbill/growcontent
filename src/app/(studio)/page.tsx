"use client";
// Onglet 0 · Accueil (PRD §3) + carte « Ton plan sur mesure » issue de l'onboarding.
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Check, RefreshCw } from "lucide-react";
import { useStudio } from "@/lib/store";
import { buildPlan } from "@/lib/plan";
import { LEXIQUE, STEP_CARDS, TABS } from "@/mock/studio";
import { Card, inputCls } from "@/components/studio/bits";
import { Mascot } from "@/components/studio/mascot";
import { DotNumber } from "@/components/studio/shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function TabRedirect() {
  // ?t=N ou #t=N ouvre directement l'onglet N
  const sp = useSearchParams();
  const router = useRouter();
  useEffect(() => {
    const raw = sp.get("t") ?? (location.hash.match(/t=(\d)/)?.[1] || null);
    const n = raw !== null ? Number(raw) : NaN;
    if (n > 0 && TABS[n]) router.replace(TABS[n].href);
  }, [sp, router]);
  return null;
}

export default function Accueil() {
  const { s, set, progress } = useStudio();
  const router = useRouter();
  const [today, setToday] = useState("");
  const [name, setName] = useState("");
  useEffect(() => {
    setToday(new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }));
  }, []);
  const plan = buildPlan(s);
  const pct = progress * 25;

  return (
    <div className="space-y-6">
      <Suspense>
        <TabRedirect />
      </Suspense>

      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="relative overflow-hidden rounded-[32px] bg-white/60 p-7 ring-1 ring-black/5 md:p-10">
          <p className="text-[13px] font-medium text-muted-foreground first-letter:uppercase">{today}</p>
          <h1 className="mt-3 text-[44px] leading-[1] font-semibold tracking-[-0.045em] md:text-[60px]">
            Hello{s.prenom ? ` ${s.prenom}` : ""},
            <span className="block text-soft">on crée ?</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            Ici, tu ne montes rien toi-même. Tu fais tes choix en cliquant, ton studio écrit pour toi ce qu&apos;il faut donner à Claude, et Claude crée ta
            vidéo ou ton carrousel.
          </p>
          {!s.prenom && (
            <form
              className="mt-5 flex max-w-sm gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (name.trim()) set({ prenom: name.trim() });
              }}
            >
              <input className={inputCls} placeholder="Ton prénom" value={name} onChange={(e) => setName(e.target.value)} />
              <Button type="submit">OK</Button>
            </form>
          )}
          <div className="pointer-events-none absolute -right-4 -bottom-2 hidden md:block">
            <Mascot size={170} />
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[32px] p-7 text-white" style={{ background: "linear-gradient(170deg,#5E5A8C,#7A5F7E 55%,#8C5A48)" }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[15px] font-semibold">Ton studio</p>
              <p className="text-[13px] text-white/75">
                {progress} étape{progress > 1 ? "s" : ""} sur 4
              </p>
            </div>
            <div
              className="grid size-16 place-items-center rounded-full"
              style={{ background: `conic-gradient(#fff ${pct * 3.6}deg, rgba(255,255,255,.2) 0)` }}
              aria-label={`${pct} %`}
            >
              <div className="grid size-12 place-items-center rounded-full bg-[#6E5D84] text-[13px] font-semibold">{pct} %</div>
            </div>
          </div>
          <div className="mt-8">
            <DotNumber value={pct} dot={6} />
          </div>
        </div>
      </section>

      {/* Ton plan sur mesure */}
      {s.onboarding.done && (
        <Card tone="bx">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#FCE8E8] px-3 py-1 text-[12px] font-semibold text-bx">Ton plan sur mesure</span>
              </div>
              <p className="mt-3 text-[22px] leading-snug font-semibold tracking-[-0.02em]">{plan.goal}</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F6F5F3] p-4">
                  <p className="text-[12px] font-medium text-muted-foreground">Rythme conseillé</p>
                  <p className="mt-1 font-semibold">{plan.rhythm}</p>
                </div>
                <div className="rounded-2xl bg-[#F6F5F3] p-4">
                  <p className="text-[12px] font-medium text-muted-foreground">Le conseil de Cerise</p>
                  <p className="mt-1 text-[14px] leading-snug">{plan.tip}</p>
                </div>
              </div>
              {plan.claudeTip && <p className="mt-3 text-[13px] text-muted-foreground">💡 {plan.claudeTip}</p>}
            </div>
            <div className="w-full rounded-[22px] bg-foreground p-5 text-white md:w-[280px]">
              {plan.step ? (
                <>
                  <p className="text-[12px] text-white/60">Étape en cours</p>
                  <p className="mt-1 text-[17px] font-semibold">{plan.step.title}</p>
                  <p className="mt-1 text-[13px] text-white/70">{plan.step.text}</p>
                  <Button className="mt-4 w-full bg-white text-foreground hover:bg-white/90" onClick={() => router.push(plan.step!.href)}>
                    Continuer <ArrowRight />
                  </Button>
                </>
              ) : (
                <>
                  <p className="text-[17px] font-semibold">Tout est prêt 🍒</p>
                  <p className="mt-1 text-[13px] text-white/70">Ton studio est complet. Prépare ta prochaine vidéo.</p>
                  <Button className="mt-4 w-full bg-white text-foreground hover:bg-white/90" onClick={() => router.push("/video")}>
                    Nouvelle vidéo <ArrowRight />
                  </Button>
                </>
              )}
            </div>
          </div>
          <button
            onClick={() => {
              set({ onboarding: { ...s.onboarding, done: false } });
              router.push("/bienvenue");
            }}
            className="mt-5 inline-flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground"
          >
            <RefreshCw className="size-3.5" /> Refaire l&apos;onboarding
          </button>
        </Card>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STEP_CARDS.map((c, i) => {
          const ok = !!s.done[c.key];
          return (
            <Link
              key={c.href}
              href={c.href}
              className={cn(
                "group flex flex-col rounded-[28px] border bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(0,0,0,.15)]",
                ok ? "border-[#2F7A45]/25" : "border-black/5",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={cn("grid size-9 place-items-center rounded-full text-[14px] font-semibold", ok ? "bg-[#E3F1E6] text-[#2F7A45]" : "bg-[#F1F0EE]")}>
                  {ok ? <Check className="size-4" strokeWidth={3} /> : i + 1}
                </span>
                <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5" />
              </div>
              <p className="mt-5 text-[17px] font-semibold tracking-[-0.02em]">{c.title}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{c.text}</p>
            </Link>
          );
        })}
      </section>

      <Card title="Petit lexique">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEXIQUE.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-[#F6F5F3] p-4">
              <dt className="font-semibold">{t}</dt>
              <dd className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <p className="text-center text-[13px] text-muted-foreground">Tes choix sont gardés sur cet appareil. Tu peux revenir quand tu veux.</p>
    </div>
  );
}
