"use client";
// Onboarding : Cerise pose 5 questions en conversation, puis prépare le studio (demande de Zak, 7 déc. 2026).
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { Mascot } from "@/components/studio/mascot";
import { Button } from "@/components/ui/button";
import { inputCls } from "@/components/studio/bits";
import { ONBOARDING, PREP_STEPS } from "@/mock/onboarding";
import { getSession, useStudio } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Onboarding } from "@/types/studio";

export default function Bienvenue() {
  const router = useRouter();
  const { s, set, ready } = useStudio();
  const [ans, setAns] = useState<Onboarding>({ done: false, platforms: [] });
  const [q, setQ] = useState(-1); // -1 = prénom
  const [name, setName] = useState("");
  const [prep, setPrep] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ready && !getSession()) router.replace("/connexion");
    if (ready) setName(s.prenom);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  useEffect(() => {
    // Ne rien renvoyer : dans les Chrome récents, scrollIntoView renvoie une promesse, que React prendrait pour une fonction de nettoyage.
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [q, prep]);

  useEffect(() => {
    if (prep < 0) return;
    if (prep >= PREP_STEPS.length) {
      const t = setTimeout(() => {
        set({ onboarding: { ...ans, done: true, at: Date.now() }, prenom: name.trim() || s.prenom });
        router.replace("/");
      }, 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPrep((p) => p + 1), 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prep]);

  const total = ONBOARDING.length;
  const pct = prep >= 0 ? 100 : Math.max(0, (q / total) * 100);

  const pick = (i: number) => {
    const cur = ONBOARDING[q];
    if (cur.multi) {
      const list = ans.platforms.includes(i) ? ans.platforms.filter((x) => x !== i) : [...ans.platforms, i];
      setAns({ ...ans, platforms: list });
      return;
    }
    setAns({ ...ans, [cur.key]: i });
    next();
  };
  const next = () => (q + 1 >= total ? setPrep(0) : setQ(q + 1));

  const label = (k: number) => {
    const qq = ONBOARDING[k];
    if (qq.multi) return ans.platforms.map((i) => qq.options[i]).join(", ") || "—";
    const v = ans[qq.key] as number | undefined;
    return v !== undefined ? qq.options[v] : "";
  };

  return (
    <div className="relative min-h-dvh">
      <div className="halo pointer-events-none fixed inset-x-0 top-0 h-[520px]" aria-hidden />
      <div className="relative mx-auto flex min-h-dvh max-w-[640px] flex-col px-4 py-6">
        <div className="glass sticky top-4 z-10 flex items-center gap-3 rounded-full px-4 py-2.5">
          <span className="text-[13px] font-medium">On fait connaissance</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/8">
            <div className="h-full rounded-full bg-foreground transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-[12px] text-muted-foreground tabular-nums">
            {Math.min(Math.max(q, 0), total)}/{total}
          </span>
        </div>

        <div className="mt-8 flex justify-center">
          <Mascot size={120} />
        </div>

        <div className="mt-6 flex flex-1 flex-col gap-4 pb-10">
          <Bubble>Coucou ! Avant de commencer, je prépare ton studio rien que pour toi. Ça prend une minute. Comment tu t&apos;appelles ?</Bubble>
          {q === -1 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setQ(0);
              }}
              className="bubble-in flex gap-2 self-end"
            >
              <input className={cn(inputCls, "w-56 bg-white")} placeholder="Ton prénom" value={name} onChange={(e) => setName(e.target.value)} autoFocus />
              <Button type="submit">
                {name.trim() ? "C'est moi" : "Passer"} <ArrowRight />
              </Button>
            </form>
          ) : (
            <Me>{name.trim() || "On passe 🙂"}</Me>
          )}

          {ONBOARDING.map((qq, k) =>
            k > q ? null : (
              <div key={qq.key} className="flex flex-col gap-4">
                <Bubble>{k === 0 && name.trim() ? `Enchantée ${name.trim()} ! ` : ""}{qq.bubble}</Bubble>
                {k < q || prep >= 0 ? (
                  <Me>{label(k)}</Me>
                ) : (
                  <div className="bubble-in flex flex-wrap justify-end gap-2">
                    {qq.options.map((o, i) => {
                      const on = qq.multi && ans.platforms.includes(i);
                      return (
                        <button
                          key={o}
                          onClick={() => pick(i)}
                          className={cn(
                            "rounded-full px-4 py-2.5 text-[14px] font-medium ring-1 transition active:scale-[0.97]",
                            on ? "bg-foreground text-white ring-foreground" : "bg-white ring-black/10 hover:ring-black/30",
                          )}
                        >
                          {on && <Check className="mr-1 inline size-3.5" />}
                          {o}
                        </button>
                      );
                    })}
                    {qq.multi && (
                      <Button onClick={next} disabled={!ans.platforms.length} className="ml-1">
                        Valider <ArrowRight />
                      </Button>
                    )}
                  </div>
                )}
              </div>
            ),
          )}

          {prep >= 0 && (
            <div className="bubble-in mt-2 rounded-[28px] border border-black/5 bg-white p-6">
              <p className="text-[18px] font-semibold tracking-[-0.02em]">Je prépare ton studio sur mesure…</p>
              <ul className="mt-4 space-y-3">
                {PREP_STEPS.map((t, i) => (
                  <li key={t} className={cn("flex items-center gap-3 text-[15px] transition-opacity", i <= prep ? "opacity-100" : "opacity-35")}>
                    <span className={cn("grid size-6 place-items-center rounded-full", i < prep ? "pop bg-[#2F7A45] text-white" : "bg-black/5")}>
                      {i < prep ? <Check className="size-3.5" strokeWidth={3} /> : i === prep ? <span className="size-2 animate-pulse rounded-full bg-foreground" /> : null}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div ref={endRef} />
        </div>
      </div>
    </div>
  );
}

function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="bubble-in flex items-end gap-2">
      <span className="mb-1 grid size-8 shrink-0 place-items-center rounded-full bg-[#FCE8E8] text-[15px]">🍒</span>
      <p className="max-w-[85%] rounded-[22px] rounded-bl-md bg-white px-4 py-3 text-[15px] leading-relaxed shadow-[0_1px_2px_rgba(0,0,0,.04)] ring-1 ring-black/5">{children}</p>
    </div>
  );
}
function Me({ children }: { children: React.ReactNode }) {
  return <p className="bubble-in max-w-[80%] self-end rounded-[22px] rounded-br-md bg-foreground px-4 py-3 text-[15px] text-white">{children}</p>;
}
