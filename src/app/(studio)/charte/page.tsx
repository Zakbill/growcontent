"use client";
// « Ma charte graphique » : récap imprimable de la DA (couleurs + codes, polices, sous-titres, effets).
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { useStudio } from "@/lib/store";
import { activeEffects, colorsOf, effectRule, fontName, textFontName } from "@/lib/messages";
import { famOf, textFam } from "@/lib/fonts";
import { contrast, hexToRgb } from "@/lib/colors";
import { FSTYLE, FW, PAL, RYTHMES, SUBS, TYPES } from "@/mock/da";
import { BK, TONE } from "@/mock/branding";
import { Button } from "@/components/ui/button";

export default function Charte() {
  const { s } = useStudio();
  const [c1, c2, c3] = colorsOf(s);
  const pal = s.pal >= 0 ? PAL[s.pal] : null;
  const accents = pal ? pal.accents : (s.brand ? [BK[s.brand.p].colors[3].hex, BK[s.brand.p].colors[4].hex] : ["#D8C4AC", "#C8A49F"]);
  const swatches = [
    { name: "Fond", hex: c2, role: "Arrière-plans, respirations", part: 60 },
    { name: "Texte", hex: c3, role: "Textes, sous-titres", part: 25 },
    { name: "Signature", hex: c1, role: "Mot-clé, accents, boutons", part: 10 },
    { name: "Appoint 1", hex: accents[0], role: "Détails, fonds secondaires", part: 3 },
    { name: "Appoint 2", hex: accents[1], role: "Touches ponctuelles", part: 2 },
  ];
  const brand = s.bname.trim() || (s.prenom ? `Studio ${s.prenom}` : "Ma marque");
  const initials = brand.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const tStyle = { fontFamily: famOf(s.font, s), fontWeight: FW[s.font], ...FSTYLE[s.font] };
  const bFam = textFam(s.font2 ?? -1);
  const fx = activeEffects(s);
  const pairs = swatches.flatMap((a, i) => swatches.slice(i + 1).map((b) => [a, b] as const)).filter(([a, b]) => contrast(a.hex, b.hex) >= 4.5).slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Button asChild variant="outline" size="sm">
          <Link href="/da">
            <ArrowLeft /> Retour à ma DA
          </Link>
        </Button>
        <Button onClick={() => window.print()}>
          <Printer /> Télécharger en PDF / imprimer
        </Button>
      </div>

      {/* Couverture */}
      <section className="charte-page relative overflow-hidden rounded-[32px] p-10 md:p-14" style={{ background: c2, color: c3 }}>
        <div className="flex items-center justify-between text-[12px] tracking-[0.25em] uppercase" style={{ fontFamily: bFam }}>
          <span>Charte graphique</span>
          <span>{new Date().getFullYear()}</span>
        </div>
        <div className="mt-16 grid size-28 place-items-center rounded-full border-2 text-[40px]" style={{ borderColor: c1, color: c1, ...tStyle }}>
          {initials}
        </div>
        <h1 className="mt-8 text-[56px] leading-[0.95] md:text-[84px]" style={{ ...tStyle, color: c1 }}>
          {brand}
        </h1>
        <p className="mt-4 max-w-lg text-[16px] leading-relaxed opacity-80" style={{ fontFamily: bFam }}>
          {s.mots ? `${s.mots}. ` : ""}
          {s.brand ? TONE[s.brand.p] : "Ton identité pour tes vidéos, tes couvertures et tes carrousels."}
        </p>
        <div className="mt-12 flex h-4 overflow-hidden rounded-full">
          {swatches.map((w) => (
            <span key={w.name} style={{ background: w.hex, flex: w.part }} />
          ))}
        </div>
      </section>

      {/* Couleurs */}
      <section className="charte-page rounded-[32px] bg-white p-8 ring-1 ring-black/5 md:p-10">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">01 · Couleurs</p>
        <h2 className="mt-2 text-[32px] font-semibold tracking-[-0.03em]">{pal ? pal.name : "Mes couleurs"}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map((w, i) => (
            <div key={w.name} className="overflow-hidden rounded-2xl ring-1 ring-black/10">
              <div className={i < 3 ? "h-40" : "h-28"} style={{ background: w.hex }} />
              <div className="space-y-0.5 p-3 text-[13px]">
                <p className="font-semibold">{w.name}</p>
                <p className="font-mono">{w.hex}</p>
                <p className="font-mono text-muted-foreground">RVB {hexToRgb(w.hex).join(", ")}</p>
                <p className="text-muted-foreground">{w.role} · {w.part} %</p>
              </div>
            </div>
          ))}
        </div>
        {pairs.length > 0 && (
          <>
            <p className="mt-8 text-[14px] font-semibold">Associations lisibles (contraste suffisant)</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {pairs.map(([a, b]) => (
                <span key={a.name + b.name} className="rounded-xl px-5 py-3 text-[18px]" style={{ background: a.hex, color: b.hex, ...tStyle }}>
                  Aa {b.name.toLowerCase()} sur {a.name.toLowerCase()}
                </span>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Typographie */}
      <section className="charte-page rounded-[32px] bg-white p-8 ring-1 ring-black/5 md:p-10">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">02 · Typographie</p>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-[13px] text-muted-foreground">Titres · {fontName(s.font, s.mfName)}</p>
            <p className="mt-2 text-[96px] leading-none" style={tStyle}>Aa</p>
            <p className="mt-4 text-[34px] leading-tight" style={tStyle}>{s.titre.trim() || "Personne ne te verra construire."}</p>
            <p className="mt-3 text-[15px] break-words opacity-70" style={tStyle}>ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789</p>
          </div>
          <div>
            <p className="text-[13px] text-muted-foreground">Texte · {textFontName(s.font2 ?? -1)}</p>
            <p className="mt-2 text-[96px] leading-none" style={{ fontFamily: bFam }}>Aa</p>
            <p className="mt-4 text-[16px] leading-relaxed" style={{ fontFamily: bFam }}>
              Tes sous-titres, tes légendes et le texte de tes slides. Une police simple, lisible sur un petit écran, même en mouvement.
            </p>
            <p className="mt-3 text-[15px] break-words opacity-70" style={{ fontFamily: bFam }}>abcdefghijklmnopqrstuvwxyz 0123456789</p>
          </div>
        </div>
      </section>

      {/* Style vidéo */}
      <section className="charte-page rounded-[32px] bg-white p-8 ring-1 ring-black/5 md:p-10">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">03 · Ton style vidéo</p>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Type de vidéo", TYPES[s.type]],
            ["Sous-titres", SUBS[s.sub]],
            ["Rythme", RYTHMES[s.rythme]],
            ["Jamais", s.jamais.trim() || "rien de criard, pas de transitions qui tournent"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-2xl bg-[#F6F5F3] p-4">
              <dt className="text-[12px] text-muted-foreground">{k}</dt>
              <dd className="mt-1 text-[15px] font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-[14px] font-semibold">Tes effets signature</p>
        {fx.length ? (
          <ul className="mt-3 space-y-3">
            {fx.map((e) => (
              <li key={e.id} className="flex gap-3">
                <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: c1 }} />
                <span>
                  <b>{e.n}</b>
                  <span className="block text-[14px] text-muted-foreground">{effectRule(e, s.opt)}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[14px] text-muted-foreground">Aucun effet : un montage simple et propre.</p>
        )}
      </section>

      {s.brand && (
        <section className="charte-page rounded-[32px] bg-white p-8 ring-1 ring-black/5 md:p-10">
          <p className="text-[12px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">04 · À faire, à éviter</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              ["À faire", BK[s.brand.p].dos],
              ["À éviter", BK[s.brand.p].donts],
              ["Direction photo", BK[s.brand.p].photo],
            ].map(([t, list]) => (
              <div key={t as string}>
                <p className="font-semibold">{t as string}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[14px] text-muted-foreground">
                  {(list as string[]).map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
