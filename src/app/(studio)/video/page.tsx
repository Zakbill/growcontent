"use client";
// Onglet 4 · Ma vidéo (PRD §7).
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useStudio } from "@/lib/store";
import { accrochesMessage, activeEffects, ajusterMessage, correctionMessage, montageConsigne, montageMessage } from "@/lib/messages";
import { AJUSTEMENTS, CHECKLIST, CSTYLES, CTAS, DUREES, FORMATS, PROBLEMES, SLIDES, VFORMS, VTYPES } from "@/mock/video";
import { Card, Chip, Chips, Field, inputCls, Note, Out, PageHeader } from "@/components/studio/bits";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const selectCls = `${inputCls} appearance-none`;

export default function Video() {
  const { s, set, markDone } = useStudio();
  const carrousel = s.ctype === 1;
  const vtype = s.vtype ?? s.type;
  const fx = activeEffects(s);
  const toggleIn = (arr: number[], i: number) => (arr.includes(i) ? arr.filter((x) => x !== i) : [...arr, i]);

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Étape 4 sur 4"
        title="Ma vidéo,"
        soft="prête à monter."
        intro="Chaque fois que tu as une vidéo à monter, viens ici. Tu remplis ton accroche, tu copies le message de montage, et Claude s'occupe du reste."
      />

      <Note>
        <b>Avant de monter :</b> garde ta vidéo brute et tes B-roll rangés dans un même dossier : tu les joindras à Claude au moment du montage.{" "}
        <Link href="/guide" className="underline">
          Comment ranger tes fichiers
        </Link>
      </Note>

      {s.styles.length > 0 && (
        <Card title="Style à utiliser">
          <div className="flex flex-wrap gap-2">
            {s.styles.map((st) => (
              <Chip key={st.name} on={s.cur === st.name} onClick={() => set({ ...structuredClone(st.data), cur: st.name })}>
                💾 {st.name}
              </Chip>
            ))}
          </div>
        </Card>
      )}

      <Card title={carrousel ? "1 · Ton carrousel" : "1 · Ta vidéo"}>
        <div className="space-y-6">
          <div className="inline-flex rounded-full bg-[#F1F0EE] p-1">
            {["Vidéo", "Carrousel"].map((t, i) => (
              <button key={t} onClick={() => set({ ctype: i })} className={cn("rounded-full px-5 py-2 text-[14px] font-medium transition", s.ctype === i ? "bg-white shadow-sm" : "text-muted-foreground")}>
                {t}
              </button>
            ))}
          </div>

          {!carrousel ? (
            <>
              <Field label="Type pour cette vidéo">
                <Chips options={VTYPES} value={vtype} onChange={(i) => set({ vtype: i })} />
              </Field>
              <Field label="Ce que tu montres">
                <Chips options={VFORMS} value={s.vform} onChange={(i) => set({ vform: i })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Durée">
                  <select className={selectCls} value={s.duree} onChange={(e) => set({ duree: Number(e.target.value) })}>
                    {DUREES.map((d, i) => (
                      <option key={d} value={i}>{d}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Format">
                  <select className={selectCls} value={s.fmt} onChange={(e) => set({ fmt: Number(e.target.value) })}>
                    {FORMATS.map((d, i) => (
                      <option key={d} value={i}>{d}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Nombre de slides">
                  <select className={selectCls} value={s.slides} onChange={(e) => set({ slides: Number(e.target.value) })}>
                    {SLIDES.map((d, i) => (
                      <option key={d} value={i}>{d}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Style des slides">
                  <Chips options={CSTYLES} value={s.cstyle} onChange={(i) => set({ cstyle: i })} />
                </Field>
              </div>
              <Field label="Ton message de carrousel" help="Ton sujet, ou ton texte si tu l'as déjà.">
                <textarea rows={3} className={inputCls} value={s.ctext} onChange={(e) => set({ ctext: e.target.value })} />
              </Field>
            </>
          )}

          <Field label={carrousel ? "Ton accroche (le texte de la 1re slide)" : "Ton accroche (le texte du début)"}>
            <input className={inputCls} placeholder="ex. Personne ne te verra construire." value={s.titre} onChange={(e) => set({ titre: e.target.value })} />
          </Field>

          {!carrousel && (
            <label className="flex items-start gap-3 rounded-2xl bg-[#FAFAF9] p-4 ring-1 ring-black/5">
              <input type="checkbox" className="mt-1 size-4 accent-[#111]" checked={s.broll} onChange={(e) => set({ broll: e.target.checked })} />
              <span>
                <span className="font-medium">Ajoute des B-rolls de ma banque</span>
                <span className="block text-[13px] text-muted-foreground">Claude pioche dans tes plans réutilisables (café, ordi, rue…) pour illustrer ce que tu dis.</span>
              </span>
            </label>
          )}

          <Field label="Appel à l'action (un seul)">
            <Chips options={CTAS} value={s.cta} onChange={(i) => set({ cta: s.cta === i ? null : i })} />
            {s.cta === 5 && <input className={`${inputCls} mt-3`} placeholder="Ton action" value={s.ctaLibre} onChange={(e) => set({ ctaLibre: e.target.value })} />}
          </Field>
        </div>
      </Card>

      <Card title="2 · Pas d'accroche ? Fais-la écrire">
        <Field label="Ton sujet (facultatif)">
          <input className={inputCls} value={s.sujet} onChange={(e) => set({ sujet: e.target.value })} />
        </Field>
        <Out text={accrochesMessage(s)} copyLabel="Copier le message accroches" />
      </Card>

      <Card title="3 · Claude a raté un passage ?">
        <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
          <Field label="À quel moment">
            <input className={inputCls} placeholder="[0:12]" value={s.rt} onChange={(e) => set({ rt: e.target.value })} />
          </Field>
          <Field label="Le problème">
            <select className={selectCls} value={s.rp} onChange={(e) => set({ rp: Number(e.target.value) })}>
              {PROBLEMES.map((d, i) => (
                <option key={d} value={i}>{d}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="mt-4">
          <Field label="Précision (facultatif)">
            <input className={inputCls} value={s.rx} onChange={(e) => set({ rx: e.target.value })} />
          </Field>
        </div>
        <Out text={correctionMessage(s)} copyLabel="Copier la correction" />
      </Card>

      <Card title="4 · Ajuster toute la vidéo">
        <Chips options={AJUSTEMENTS.map((a) => a[0])} value={s.adj} onChange={(i) => set({ adj: toggleIn(s.adj, i) })} />
        <label className="mt-4 flex items-start gap-3">
          <input type="checkbox" className="mt-1 size-4 accent-[#111]" checked={s.adjKeep} onChange={(e) => set({ adjKeep: e.target.checked })} />
          <span>
            <span className="font-medium">Garder ce changement pour toutes mes prochaines vidéos</span>
            <span className="block text-[13px] text-muted-foreground">Claude l&apos;ajoute à ta DA, et tu mets aussi à jour ton outil (onglet 2).</span>
          </span>
        </label>
        <Out text={ajusterMessage(s)} copyLabel="Copier les ajustements" />
      </Card>

      <Card title="5 · Avant de publier">
        <ul className="space-y-2">
          {CHECKLIST.map((c, i) => (
            <li key={c}>
              <label className="flex items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-[#F6F5F3]">
                <input type="checkbox" className="size-4 accent-[#111]" checked={s.chk.includes(i)} onChange={() => set({ chk: toggleIn(s.chk, i) })} />
                <span className={cn("text-[15px]", s.chk.includes(i) && "text-muted-foreground line-through")}>{c}</span>
              </label>
            </li>
          ))}
        </ul>
        <Button variant="outline" size="sm" className="mt-4" onClick={() => set({ chk: [] })}>
          Nouvelle vidéo : tout décocher
        </Button>
      </Card>
      <Card tone="bx" title="Ton message de montage" help={montageConsigne(s)}>
        <Out text={montageMessage(s)} copyLabel="Copier le message de montage" onCopied={() => markDone("vid")} />
        <div className="mt-5 rounded-2xl bg-[#F6F5F3] p-4">
          <p className="text-[14px] font-medium">Tes effets dans cette vidéo</p>
          <p className="mt-1 text-[14px]">{fx.length ? fx.map((e) => e.n).join(" · ") : "Aucun effet."}</p>
          <p className="mt-1 text-[13px] text-muted-foreground">Ils sont déjà dans ta DA : Claude les applique tout seul.</p>
          <Button asChild size="sm" variant="outline" className="mt-3">
            <Link href="/effets">
              Changer mes effets <ArrowRight />
            </Link>
          </Button>
        </div>
      </Card>

    </div>
  );
}
