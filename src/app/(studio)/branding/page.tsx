"use client";
// Onglet 1 · Ton branding (PRD §4).
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Download, Eye } from "lucide-react";
import { useStudio } from "@/lib/store";
import { scoreQuiz } from "@/lib/quiz";
import { ficheHTML } from "@/lib/charte";
import { baseText, brandingMessage } from "@/lib/messages";
import { downloadText, slug } from "@/lib/browser";
import { BASE_FIELDS, BK, FXP, NAMES, QUIZ, RYTHME_LABEL, TONE, UNIV_AUTRE } from "@/mock/branding";
import { FONTS } from "@/mock/da";
import { EFFECTS } from "@/mock/effects";
import { Card, Chip, Field, inputCls, Note, Out, PageHeader, Swatches } from "@/components/studio/bits";
import { Button } from "@/components/ui/button";

export default function Branding() {
  const { s, set, markDone } = useStudio();
  const router = useRouter();
  const resRef = useRef<HTMLDivElement>(null);
  const [showFiche, setShowFiche] = useState(false);

  const toggle = (qi: number, oi: number) => {
    const q = QUIZ[qi];
    const cur = s.quiz[qi] ?? [];
    let next: number[];
    if (q.max === 1) next = [oi];
    else if (cur.includes(oi)) next = cur.filter((x) => x !== oi);
    else if (cur.length >= q.max) return;
    else next = [...cur, oi];
    const quiz = s.quiz.map((a, i) => (i === qi ? next : a));
    set({ quiz });
  };

  const discover = () => {
    if (QUIZ.some((_, i) => !(s.quiz[i] ?? []).length)) {
      alert("Réponds à toutes les questions 🍒");
      return;
    }
    set({ brand: scoreQuiz(s.quiz, s.univAutre) });
    markDone("brand");
    setTimeout(() => resRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  const useForDA = () => {
    if (!s.brand) return;
    const { p, f, r, words } = s.brand;
    const fx = [...s.fx];
    for (const id of FXP[p]) if (!fx.includes(id)) fx.push(id);
    set({ pal: p, font: f, rythme: r, mots: words.join(", "), fx });
    router.push("/da");
  };

  const b = s.brand;
  const fiche = b ? ficheHTML(s) : "";

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Étape 1 sur 4"
        title="Ton branding"
        soft="en 5 questions."
        intro="Réponds à 5 questions en cliquant. Le studio te propose tes couleurs, tes polices et ta façon de parler. Juste en dessous, remplis ta base : qui tu es et à qui tu parles."
      />

      {QUIZ.map((q, qi) => (
        <Card
          key={qi}
          title={
            <span className="flex items-center gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-[#F2E4F7] text-[13px] font-semibold text-[#6B3D84]">{qi + 1}</span>
              {q.title}
              {q.max > 1 && <span className="ml-auto text-[13px] font-medium text-muted-foreground tabular-nums">{(s.quiz[qi] ?? []).length}/{q.max}</span>}
            </span>
          }
          help={q.help}
        >
          <div className="flex flex-wrap gap-2">
            {q.options.map((o, oi) => (
              <Chip key={oi} on={(s.quiz[qi] ?? []).includes(oi)} onClick={() => toggle(qi, oi)}>
                {o.label}
              </Chip>
            ))}
          </div>
          {qi === 1 && s.quiz[1]?.[0] === UNIV_AUTRE && (
            <input className={`${inputCls} mt-4`} placeholder="Précise ton univers (ex. coiffure, ongles, santé, musique…)" value={s.univAutre} onChange={(e) => set({ univAutre: e.target.value })} />
          )}
        </Card>
      ))}

      <div className="flex justify-center">
        <Button size="lg" onClick={discover}>
          Découvrir mon branding <ArrowRight />
        </Button>
      </div>

      {b && (
        <div ref={resRef} className="scroll-mt-6 space-y-6">
          <section className="overflow-hidden rounded-[32px] border border-black/5 bg-white">
            <div className="flex flex-col gap-4 p-7 md:flex-row md:items-center md:justify-between" style={{ background: `linear-gradient(135deg, ${BK[b.p].colors[1].hex}, #fff)` }}>
              <div>
                <p className="text-[13px] font-medium text-muted-foreground">Ton branding</p>
                <p className="mt-1 text-[34px] leading-tight font-semibold tracking-[-0.04em]" style={{ color: BK[b.p].colors[0].hex }}>
                  {NAMES[b.p]}
                </p>
              </div>
              <Swatches colors={BK[b.p].colors.slice(0, 3).map((c) => c.hex)} size={40} />
            </div>
            <dl className="grid gap-px bg-black/5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Tes couleurs", BK[b.p].colors.slice(0, 3).map((c) => `${c.name} ${c.hex}`).join(" · ")],
                ["Tes polices", FONTS[b.f]],
                ["Ton rythme", RYTHME_LABEL[b.r]],
                ["Tes 3 mots", b.words.join(", ")],
                ["Ta façon de parler", TONE[b.p]],
                ["Effets conseillés", FXP[b.p].map((id) => EFFECTS.find((e) => e.id === id)?.n).join(" · ")],
              ].map(([k, v]) => (
                <div key={k} className="bg-white p-5">
                  <dt className="text-[12px] font-medium text-muted-foreground">{k}</dt>
                  <dd className="mt-1 text-[15px] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="p-6">
              <Button onClick={useForDA}>
                Utiliser ce branding pour ma DA <ArrowRight />
              </Button>
            </div>
          </section>

          <Card title="✨ Ton identité visuelle complète" help="Une charte en 7 pages : tes couleurs, tes polices, ton logo, tes règles et ta direction photo.">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input className={inputCls} placeholder="Le nom de ta marque (ex. GroWithCarlita)" value={s.bname} onChange={(e) => set({ bname: e.target.value })} />
              <Button onClick={() => setShowFiche(true)}>
                <Eye /> Découvrir
              </Button>
              <Button variant="outline" onClick={() => downloadText(fiche, `identite_visuelle_${slug(s.bname)}.html`, "text/html")}>
                <Download /> Télécharger
              </Button>
            </div>
            {showFiche && <iframe title="Ta charte graphique" srcDoc={fiche} className="mt-5 h-[80vh] w-full rounded-2xl border border-black/10 bg-[#eee]" />}
          </Card>

          <Card title="Pour aller plus loin avec Claude" help="Colle ce message dans Claude : il t'aide à affiner ton branding et écrit ta charte en une page.">
            <Out text={brandingMessage(s)} copyLabel="Copier le message" />
          </Card>
        </div>
      )}

      <Card tone="bx" title="Ta base : qui tu es, pour Claude" help="Remplis-la une fois. Claude s'en sert pour écrire avec tes mots, pour ta cible.">
        <div className="grid gap-5 md:grid-cols-2">
          {BASE_FIELDS.map((f) => (
            <Field key={f.key} label={f.label} help={f.help}>
              <textarea rows={2} className={inputCls} placeholder={`ex. ${f.ph}`} value={s.b[f.key] ?? ""} onChange={(e) => set({ b: { ...s.b, [f.key]: e.target.value } })} />
            </Field>
          ))}
        </div>
        <Out text={baseText(s)} copyLabel="Copier ma base" onCopied={() => markDone("base")} download={{ filename: "ma_base_claude.md", label: "Télécharger le fichier" }} />
        <Note className="mt-4">Dans Claude, crée un Projet et colle ta base dans ses instructions. Ensuite, ta DA (onglet 2) vient juste en dessous.</Note>
      </Card>
    </div>
  );
}
