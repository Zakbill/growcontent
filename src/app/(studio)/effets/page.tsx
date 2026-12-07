"use client";
// Onglet 3 · Tes effets (PRD §6).
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useStudio } from "@/lib/store";
import { allEffects, colorsOf, effectRule, effetVuMessage } from "@/lib/messages";
import { EMOJIS, FILTERS, type EffectCat } from "@/mock/effects";
import { Card, Chip, CopyButton, Field, inputCls, Out, PageHeader } from "@/components/studio/bits";
import { EffectDemo } from "@/components/studio/effect-demo";
import { famOf } from "@/lib/fonts";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LEVEL_CLS: Record<string, string> = {
  Facile: "bg-[#E3F1E6] text-[#2F7A45]",
  Moyen: "bg-[#FCE8D6] text-[#8A4B1D]",
  Avancé: "bg-[#2D120D] text-[#FFF8CA]",
  Perso: "bg-[#F2E4F7] text-[#6B3D84]",
};

export default function Effets() {
  const { s, set, markDone } = useStudio();
  const [filter, setFilter] = useState<EffectCat | "Tous">("Tous");
  const [vu, setVu] = useState("");
  const [vur, setVur] = useState("");
  const [vun, setVun] = useState("");
  const [c1, c2, c3] = colorsOf(s);
  const emoji = s.opt.emoji || "🍒";

  const list = allEffects(s.custom).filter((e) => filter === "Tous" || e.c === filter);

  const toggle = (id: string) => {
    set({ fx: s.fx.includes(id) ? s.fx.filter((x) => x !== id) : [...s.fx, id] });
    markDone("fx");
  };

  const addCustom = () => {
    const rule = vur.trim();
    if (!rule) return alert("Colle d'abord la règle écrite par Claude 🍒");
    const id = "c" + Date.now();
    const n = vun.trim() || `Mon effet ${s.custom.length + 1}`;
    set({ custom: [...s.custom, { id, c: "Mes trouvailles", n, d: rule, t: "Ajouté par toi", lv: "Perso", p: rule }], fx: [...s.fx, id] });
    markDone("fx");
    setFilter("Tous");
    setVur("");
    setVun("");
  };
  const delCustom = (id: string) => set({ custom: s.custom.filter((c) => c.id !== id), fx: s.fx.filter((x) => x !== id) });

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Étape 3 sur 4"
        title="Tes effets,"
        soft="2 ou 3, pas plus."
        intro="Regarde les effets bouger, puis garde-en 2 ou 3 qui te ressemblent. Pas plus : un style se reconnaît parce qu'il se répète."
      />

      <Card title="✨ J'ai vu un effet ailleurs, je veux le même" help="Fais plutôt un enregistrement d'écran qu'une capture. Décris : le moment, ce qui bouge, comment, la durée, les couleurs, le son.">
        <p className="rounded-2xl bg-[#F6F5F3] px-4 py-3 text-[13px] italic text-muted-foreground">
          Exemple : « Au début, le titre arrive du bas en rebondissant deux fois, en jaune, avec un petit pop, en moins d&apos;une seconde. »
        </p>
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          <div>
            <Field label="1. Décris l'effet (facultatif)">
              <textarea rows={3} className={inputCls} value={vu} onChange={(e) => setVu(e.target.value)} placeholder="Ce que tu as vu…" />
            </Field>
            <Out text={effetVuMessage(vu)} copyLabel="Copier le message" />
          </div>
          <div className="space-y-4">
            <Field label="2. Colle la règle écrite par Claude">
              <textarea rows={3} className={inputCls} value={vur} onChange={(e) => setVur(e.target.value)} placeholder="La règle d'une ligne donnée par Claude" />
            </Field>
            <Field label="Nom de ton effet">
              <input className={inputCls} value={vun} onChange={(e) => setVun(e.target.value)} placeholder={`Mon effet ${s.custom.length + 1}`} />
            </Field>
            <Button onClick={addCustom}>
              <Plus /> Ajouter à ma bibliothèque et à ma DA
            </Button>
          </div>
        </div>
      </Card>

      <Card
        title="La bibliothèque"
        help="Regarde chaque effet en mouvement. Clique Ajouter à ma DA pour que Claude l'utilise sur toutes tes vidéos, ou Copier pour une vidéo pour l'essayer une seule fois. Astuce : 2 ou 3 effets suffisent pour un style reconnaissable."
      >
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <Chip key={f} on={filter === f} onClick={() => setFilter(f)}>
              {f}
            </Chip>
          ))}
        </div>
        <p className="mt-4 text-[13px] text-muted-foreground">
          {s.fx.length} effet{s.fx.length > 1 ? "s" : ""} dans ta DA · {list.length} affiché{list.length > 1 ? "s" : ""}
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((e) => {
            const on = s.fx.includes(e.id);
            return (
              <article key={e.id} className={cn("flex flex-col rounded-[24px] p-3 ring-1 transition", on ? "bg-white ring-foreground" : "bg-[#FAFAF9] ring-black/5")}>
                <EffectDemo id={e.id} cat={e.c} color={c1} c2={c2} c3={c3} emoji={emoji} font={famOf(s.font, s)} />
                <div className="flex flex-1 flex-col px-2 pt-3 pb-1">
                  <h3 className="font-semibold tracking-[-0.01em]">{e.n}</h3>
                  <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-medium">
                    <span className="rounded-full bg-[#E3EEFC] px-2 py-0.5 text-[#2F5C99]">{e.c}</span>
                    <span className="rounded-full bg-[#F1F0EE] px-2 py-0.5 text-[#444]">{e.t}</span>
                    <span className={cn("rounded-full px-2 py-0.5", LEVEL_CLS[e.lv])}>{e.lv}</span>
                  </div>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{e.d}</p>
                  {e.lv === "Avancé" && <p className="mt-2 text-[12px] text-[#8A4B1D]">Plus simple avec Claude Code. Avec Claude, il peut proposer une version plus simple.</p>}
                  {e.id === "emoji" && (
                    <div className="mt-3">
                      <p className="text-[12px] font-medium">Ton emoji</p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {EMOJIS.map((x) => (
                          <button key={x} onClick={() => set({ opt: { ...s.opt, emoji: x } })} className={cn("grid size-8 place-items-center rounded-full text-[16px]", emoji === x ? "bg-foreground" : "bg-white ring-1 ring-black/5")}>
                            {x}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <Button size="sm" variant={on ? "default" : "outline"} onClick={() => toggle(e.id)}>
                      {on ? (
                        <>
                          <Check /> Dans ma DA
                        </>
                      ) : (
                        <>
                          <Plus /> Ajouter à ma DA
                        </>
                      )}
                    </Button>
                    <CopyButton text={effectRule(e, s.opt)} label="Copier pour une vidéo" variant="outline" className="h-9 px-4 text-[13px]" />
                    {e.c === "Mes trouvailles" && (
                      <button className="text-[12px] text-muted-foreground underline" onClick={() => delCustom(e.id)}>
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
          {list.length === 0 && <p className="text-[14px] text-muted-foreground">Pas encore de trouvaille. Ajoute-en une avec le bloc du haut.</p>}
        </div>
      </Card>
    </div>
  );
}
