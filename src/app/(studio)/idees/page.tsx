"use client";
// Onglet 6 · Idées et scripts (PRD §9.1).
import Link from "next/link";
import { useStudio } from "@/lib/store";
import { ideesMessage, scriptMessage } from "@/lib/messages";
import { ANGLES, SCRIPT_DUREES } from "@/mock/video";
import { Card, Chips, Field, inputCls, Out, PageHeader } from "@/components/studio/bits";

const MODE20 = [
  ["Trouve ton idée", "Copie le message idées ci-dessous, garde celle qui te parle."],
  ["Fais écrire ton script", "Colle ton idée dans la case script."],
  ["Filme en une prise", "Ton téléphone, une lumière de face, c'est tout."],
  ["Monte et publie", "Onglet 4, puis onglet 5."],
];

export default function Idees() {
  const { s, set } = useStudio();
  return (
    <div className="space-y-6">
      <PageHeader title="Idées et scripts," soft="en 20 minutes." intro="Pas d'idée ou pas le temps ? Trouve une idée, fais écrire ton script, puis filme. Le mode 20 minutes te guide dans l'ordre." />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {MODE20.map(([t, d], i) => {
          const body = (
            <>
              <span className="grid size-9 place-items-center rounded-full bg-[#FCE8D6] text-[14px] font-semibold text-[#8A4B1D]">{i + 1}</span>
              <p className="mt-4 font-semibold tracking-[-0.01em]">{t}</p>
              <p className="mt-1 text-[14px] text-muted-foreground">{d}</p>
            </>
          );
          const cls = "block rounded-[24px] border border-black/5 bg-white p-5";
          return i === 3 ? (
            <Link key={t} href="/video" className={`${cls} transition hover:-translate-y-0.5`}>
              {body}
            </Link>
          ) : (
            <div key={t} className={cls}>
              {body}
            </div>
          );
        })}
      </section>

      <Card title="1 · Ta banque d'idées" help="Plus jamais « je ne sais pas quoi dire ». Choisis un angle, Claude te propose des idées pensées pour ta cible.">
        <Chips options={ANGLES} value={s.ia} onChange={(i) => set({ ia: i })} />
        <Out text={ideesMessage(s)} copyLabel="Copier le message idées" />
      </Card>

      <Card title="2 · Ton script face caméra">
        <div className="grid gap-4 md:grid-cols-[1fr_auto]">
          <Field label="Ton idée">
            <input className={inputCls} placeholder="Colle ici l'idée choisie" value={s.isj} onChange={(e) => set({ isj: e.target.value })} />
          </Field>
          <Field label="Durée">
            <Chips options={SCRIPT_DUREES} value={s.sd} onChange={(i) => set({ sd: i })} />
          </Field>
        </div>
        <Out text={scriptMessage(s)} copyLabel="Copier le message script" />
      </Card>

      <Card title="Ton ordre">
        <ol className="list-decimal space-y-1.5 pl-5 text-[15px]">
          <li>Une idée (ici).</li>
          <li>Ton script (ici).</li>
          <li>Tu filmes en une prise, sans viser la perfection.</li>
          <li>Claude monte ta vidéo (onglet 4).</li>
          <li>Tu publies (onglet 5).</li>
        </ol>
      </Card>
    </div>
  );
}
