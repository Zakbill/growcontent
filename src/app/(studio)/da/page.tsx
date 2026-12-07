"use client";
// Onglet 2 · Ta DA (PRD §5).
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { useStudio } from "@/lib/store";
import { STYLE_KEYS, type StudioState } from "@/types/studio";
import { DUOS, FONT_CHOICES, FSTYLE, FW, PAL, RYTHMES, SUBS, TEXT_FONTS, TYPES } from "@/mock/da";
import { activeEffects, claudeMd, colorsOf, daForClaude, daUpdateClaude, daUpdateCode, skillMd } from "@/lib/messages";
import { genPal, normHex } from "@/lib/colors";
import { famOf, ensureCustomFont, textFam } from "@/lib/fonts";
import { Card, Chip, Chips, inputCls, Note, Out, PageHeader, Step } from "@/components/studio/bits";
import { PhonePreview } from "@/components/studio/phone-preview";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COLOR_LABELS: [keyof Pick<StudioState, "c1" | "c2" | "c3">, string][] = [
  ["c1", "signature"],
  ["c2", "fond"],
  ["c3", "texte"],
];

export default function DA() {
  const { s, set, markDone } = useStudio();
  const [styleName, setStyleName] = useState("");
  const [ideas, setIdeas] = useState(false);
  const [hexDraft, setHexDraft] = useState<Record<string, string>>({});
  const [gName, setGName] = useState(s.mfGoogle);
  const cur = colorsOf(s);

  const saveStyle = () => {
    const name = styleName.trim();
    if (!name) return alert("Donne un nom à ton style 🍒");
    const data = Object.fromEntries(STYLE_KEYS.map((k) => [k, structuredClone(s[k])])) as StudioState["styles"][number]["data"];
    const styles = [...s.styles.filter((x) => x.name !== name), { name, data }];
    set({ styles, cur: name });
    setStyleName("");
  };
  const loadStyle = (name: string) => {
    const st = s.styles.find((x) => x.name === name);
    if (st) set({ ...structuredClone(st.data), cur: name });
  };
  const delStyle = (name: string) => {
    if (!confirm(`Supprimer le style « ${name} » ?`)) return;
    set({ styles: s.styles.filter((x) => x.name !== name), cur: s.cur === name ? "" : s.cur });
  };

  const setColor = (k: "c1" | "c2" | "c3", v: string) => {
    const base = colorsOf(s);
    // passer en couleurs perso en gardant les deux autres couleurs actuelles
    set({ c1: s.c1 || base[0], c2: s.c2 || base[1], c3: s.c3 || base[2], [k]: v, pal: -1 });
  };

  const onFontFile = (f: File | undefined) => {
    if (!f) return;
    if (f.size > 1.5 * 1024 * 1024) return alert("Fichier trop lourd (1,5 Mo maximum).");
    const r = new FileReader();
    r.onload = () => {
      const name = f.name.replace(/\.(ttf|otf|woff2?)$/i, "");
      const patch = { mfData: String(r.result), mfName: name, mfGoogle: "", font: 8 };
      set(patch);
      ensureCustomFont(patch);
    };
    r.readAsDataURL(f);
  };
  const useGoogle = () => {
    const n = gName.trim();
    if (!n) return;
    const patch = { mfGoogle: n, mfName: n, mfData: "", font: 8 };
    set(patch);
    ensureCustomFont(patch);
  };

  const fxList = activeEffects(s);

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Étape 2 sur 4"
        title="Ta DA,"
        soft="ton style de vidéo."
        intro="Choisis le style de tes vidéos : couleurs, police, sous-titres, rythme. L'aperçu change en direct. À la fin, tu copies ta DA et tu la donnes une seule fois à Claude."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
        <Card title="💾 Mes styles enregistrés" help="Enregistre plusieurs styles (ex. « Tuto » et « Lifestyle ») et passe de l'un à l'autre.">
          {s.styles.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {s.styles.map((st) => (
                <span key={st.name} className={cn("inline-flex items-center rounded-full", s.cur === st.name ? "bg-foreground text-white" : "bg-[#F1F0EE]")}>
                  <button className="py-2 pr-1 pl-4 text-[14px] font-medium" onClick={() => loadStyle(st.name)}>
                    {st.name}
                  </button>
                  <button aria-label={`Supprimer ${st.name}`} className="rounded-full p-2 opacity-60 hover:opacity-100" onClick={() => delStyle(st.name)}>
                    <X className="size-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input className={inputCls} placeholder="Nom de ce style" value={styleName} onChange={(e) => setStyleName(e.target.value)} />
            <Button onClick={saveStyle}>Enregistrer</Button>
          </div>
        </Card>
          <Card title="Ton type de vidéo" help="Ce que tu filmes le plus souvent.">
            <Chips options={TYPES} value={s.type} onChange={(i) => set({ type: i })} />
          </Card>

          <Card title="Tes couleurs" help="Choisis une palette, ou crée la tienne. Chaque palette donne 5 couleurs : signature, fond, texte et 2 couleurs d'appoint.">
            <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">
              {PAL.map((p, i) => {
                const on = s.pal === i;
                const all = [p.colors[1], p.colors[0], p.colors[2], ...p.accents];
                return (
                  <button
                    key={p.name}
                    onClick={() => set({ pal: i })}
                    className={cn("group overflow-hidden rounded-[22px] text-left ring-2 transition hover:-translate-y-0.5", on ? "ring-foreground shadow-[0_14px_30px_-14px_rgba(0,0,0,.35)]" : "ring-transparent hover:ring-black/10")}
                  >
                    <div className="relative flex h-28">
                      {all.map((c, k) => (
                        <span key={k} className="h-full transition-[flex] duration-300 group-hover:flex-[1.4_1_0%]" style={{ background: c, flex: k === 0 ? 2.2 : k === 1 ? 1.4 : 1 }} />
                      ))}
                      <span className="absolute top-3 left-3 text-[22px] leading-none font-semibold" style={{ color: p.colors[0], fontFamily: "'Instrument Serif', serif" }}>
                        Aa
                      </span>
                      {on && <span className="absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full bg-foreground text-[12px] text-white">✓</span>}
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white px-4 py-3">
                      <span className="text-[14px] font-semibold">{p.name}</span>
                      <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", p.tag === "Tendance 2026" ? "bg-[#F2E4F7] text-[#6B3D84]" : "bg-[#F1F0EE] text-[#555]")}>{p.tag}</span>
                    </div>
                  </button>
                );
              })}
            </div>
            <div className={cn("mt-5 rounded-[22px] p-5 ring-1", s.pal === -1 ? "ring-foreground" : "ring-black/5")}>
              <p className="text-[14px] font-semibold">Mes couleurs perso</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {COLOR_LABELS.map(([k, label], i) => (
                  <label key={k} className="flex flex-col overflow-hidden rounded-2xl ring-1 ring-black/10">
                    <span className="relative h-20" style={{ background: cur[i] }}>
                      <input type="color" className="absolute inset-0 size-full cursor-pointer opacity-0" value={cur[i]} onChange={(e) => setColor(k, e.target.value.toUpperCase())} />
                    </span>
                    <span className="flex items-center gap-2 bg-white px-3 py-2">
                      <span className="text-[12px] text-muted-foreground">{label}</span>
                      <input
                        className="w-full min-w-0 bg-transparent text-right font-mono text-[13px] uppercase outline-none"
                        maxLength={7}
                        value={hexDraft[k] ?? cur[i]}
                        onChange={(e) => {
                          setHexDraft({ ...hexDraft, [k]: e.target.value });
                          const h = normHex(e.target.value);
                          if (h) setColor(k, h);
                        }}
                        onBlur={() => setHexDraft({ ...hexDraft, [k]: undefined as unknown as string })}
                      />
                    </span>
                  </label>
                ))}
              </div>
              <p className="mt-4 text-[13px] text-muted-foreground">Pas d&apos;idée ? Choisis seulement ta couleur signature, et l&apos;outil te propose des palettes qui vont avec.</p>
              <Button variant="outline" size="sm" className="mt-2" onClick={() => setIdeas(true)}>
                Voir des idées de palettes
              </Button>
              {ideas && (
                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
                  {genPal(cur[0]).map((p, i) => {
                    const chosen = s.pal === -1 && s.c1 === p[0] && s.c2 === p[1] && s.c3 === p[2];
                    return (
                      <div key={i} className="overflow-hidden rounded-2xl ring-1 ring-black/5">
                        <div className="p-4" style={{ background: p[1] }}>
                          <p className="text-[20px] leading-tight" style={{ color: p[0], fontFamily: famOf(s.font, s), fontWeight: FW[s.font] }}>Ton titre</p>
                          <p className="text-[13px]" style={{ color: p[2] }}>ton texte ici</p>
                          <div className="mt-3 flex h-3 overflow-hidden rounded-full">
                            {p.map((c, k) => <span key={k} className="flex-1" style={{ background: c }} />)}
                          </div>
                        </div>
                        <button className={cn("w-full py-2 text-[13px] font-medium", chosen ? "bg-foreground text-white" : "bg-white hover:bg-[#F6F5F3]")} onClick={() => set({ c1: p[0], c2: p[1], c3: p[2], pal: -1 })}>
                          {chosen ? "Choisie" : "Choisir"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
              {ideas && <p className="mt-3 text-[12px] text-muted-foreground">Envie d&apos;explorer encore ? coolors.co génère des palettes à l&apos;infini…</p>}
            </div>
          </Card>

          <Card title="Tes polices" help="8 polices tendance 2026 pour tes titres, une police de texte pour tes sous-titres. Ou prends un duo tout prêt.">
            <p className="text-[13px] font-semibold text-muted-foreground">Duos prêts à l&apos;emploi</p>
            <div className="mt-2 flex gap-3 overflow-x-auto pb-2">
              {DUOS.map((d) => {
                const on = s.font === d.t && (s.font2 ?? -1) === d.b;
                return (
                  <button key={d.name} onClick={() => set({ font: d.t, font2: d.b })} className={cn("min-w-[150px] shrink-0 rounded-2xl p-4 text-left ring-1 transition", on ? "bg-foreground text-white ring-foreground" : "bg-[#FAFAF9] ring-black/5 hover:ring-black/20")}>
                    <span className="block text-[24px] leading-none" style={{ fontFamily: FONT_CHOICES[d.t].css, fontWeight: FONT_CHOICES[d.t].weight, ...FSTYLE[d.t] }}>{d.name}</span>
                    <span className="mt-2 block text-[12px] opacity-75" style={{ fontFamily: textFam(d.b) }}>{d.vibe}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-[13px] font-semibold text-muted-foreground">Police de titre</p>
            <div className="mt-2 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {FONT_CHOICES.map((f, i) =>
                i === 8 && !s.mfName ? null : (
                  <button
                    key={f.family}
                    onClick={() => set({ font: i })}
                    className={cn("group relative flex min-h-[132px] flex-col justify-between overflow-hidden rounded-2xl p-4 text-left ring-1 transition", s.font === i ? "bg-foreground text-white ring-foreground" : "bg-[#FAFAF9] ring-black/5 hover:ring-black/20")}
                  >
                    <span className="text-[44px] leading-none transition group-hover:scale-105" style={{ fontFamily: famOf(i, s), fontWeight: FW[i] }}>
                      Aa
                    </span>
                    <span>
                      <span className="block truncate text-[16px] leading-tight" style={{ fontFamily: famOf(i, s), fontWeight: FW[i], ...FSTYLE[i] }}>
                        {i === 0 ? <>Ton <i>titre</i></> : "Ton titre"}
                      </span>
                      <span className="mt-1 block text-[11px] opacity-70">{i === 8 ? `Ma police : ${s.mfName}` : `${f.family} · ${f.vibe}`}</span>
                    </span>
                  </button>
                ),
              )}
            </div>

            <p className="mt-5 text-[13px] font-semibold text-muted-foreground">Police de texte (sous-titres, légendes)</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {TEXT_FONTS.map((i) => (
                <Chip key={i} on={(s.font2 ?? -1) === i} onClick={() => set({ font2: i })}>
                  <span style={{ fontFamily: textFam(i) }}>{i < 0 ? "Inter" : FONT_CHOICES[i].family}</span>
                </Chip>
              ))}
            </div>

            <div className="mt-5 rounded-2xl bg-[#FAFAF9] p-4 ring-1 ring-black/5">
              <p className="text-[14px] font-medium">Ta propre police</p>
              <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-center">
                <label className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-4 py-2 text-[13px] font-medium ring-1 ring-black/10 hover:ring-black/30">
                  Importer un fichier (.ttf, .otf, .woff)
                  <input type="file" accept=".ttf,.otf,.woff,.woff2" className="hidden" onChange={(e) => onFontFile(e.target.files?.[0])} />
                </label>
                <span className="text-[13px] text-muted-foreground">ou</span>
                <div className="flex flex-1 gap-2">
                  <input className={inputCls} placeholder="Nom Google Fonts (ex. Poppins)" value={gName} onChange={(e) => setGName(e.target.value)} />
                  <Button variant="outline" onClick={useGoogle}>
                    Utiliser
                  </Button>
                </div>
              </div>
              {s.mfName && (
                <p className="mt-3 text-[13px] text-muted-foreground">
                  Police active : <b className="text-foreground">{s.mfName}</b>. Pense à donner aussi le fichier à Claude pour qu&apos;il l&apos;utilise dans tes vidéos.
                </p>
              )}
            </div>
          </Card>

          <Card title="Tes sous-titres" help="Comment les mots apparaissent.">
            <Chips options={SUBS} value={s.sub} onChange={(i) => set({ sub: i })} />
          </Card>
          <Card title="Ton rythme" help="La vitesse du montage.">
            <Chips options={RYTHMES} value={s.rythme} onChange={(i) => set({ rythme: i })} />
          </Card>
          <Card title="Tes effets">
            <p className="text-[15px]">{fxList.length ? fxList.map((e) => e.n).join(" · ") : "Aucun effet pour l'instant."}</p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/effets">
                Choisir mes effets <ArrowRight />
              </Link>
            </Button>
          </Card>
          <Card title="Ce que tu ne veux jamais voir" help="Écris-le avec tes mots (facultatif).">
            <input className={inputCls} placeholder="ex. des emojis partout, des transitions qui tournent…" value={s.jamais} onChange={(e) => set({ jamais: e.target.value })} />
          </Card>
        </div>

        <div className="min-w-0 xl:sticky xl:top-6 xl:self-start">
          <Card className="flex flex-col items-center !p-5">
            <PhonePreview s={s} />
            <Button asChild variant="outline" className="mt-5 w-full">
              <Link href="/charte">Voir ma charte graphique</Link>
            </Button>
          </Card>
        </div>
      </div>

      <Card title="Ta DA, prête pour Claude">
        <p className="text-[14px] text-muted-foreground">
          Tu découvres Claude ? Choisis <b>J&apos;utilise Claude</b>, c&apos;est le plus simple.{" "}
          <Link href="/guide" className="underline">
            Voir comment faire, en images
          </Link>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Chip on={s.mode === 0} onClick={() => set({ mode: 0 })}>
            J&apos;utilise Claude
          </Chip>
          <Chip on={s.mode === 1} onClick={() => set({ mode: 1 })}>
            J&apos;utilise Claude Code 🚀
          </Chip>
        </div>

        {s.mode === 0 ? (
          <div className="mt-6 space-y-6">
            <div className="space-y-3">
              <Step n={1} title="Ta DA, à coller une fois">
                Ouvre <b>Projets</b> dans Claude, crée le projet « Mes vidéos », puis colle ta DA dans ses <b>Instructions</b>.
              </Step>
              <Out text={daForClaude(s)} copyLabel="Copier ma DA" onCopied={() => markDone("da")} />
              <p className="text-[13px] text-muted-foreground">Ensuite, chaque vidéo se prépare dans l&apos;onglet 4 · Ma vidéo.</p>
            </div>
            <div className="rounded-2xl bg-[#F6F5F3] p-5">
              <p className="font-medium">🔄 Tu as modifié ta DA ?</p>
              <Out text={daUpdateClaude(s)} copyLabel="Copier le message + ma nouvelle DA" onCopied={() => markDone("da")} />
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div>
              <Step n={1} title="Ta mémoire : CLAUDE.md">
                À déposer dans ton dossier de marque, à côté de tes dossiers 01 à 07.
              </Step>
              <Out text={claudeMd(s)} copyLabel="Copier" onCopied={() => markDone("da")} download={{ filename: "CLAUDE.md" }} />
            </div>
            <div>
              <Step n={2} title="Ton skill de montage">
                À déposer dans : ton dossier › .claude › skills › montage › SKILL.md
              </Step>
              <Out text={skillMd(s)} copyLabel="Copier" onCopied={() => markDone("da")} download={{ filename: "SKILL.md" }} />
            </div>
            <div className="rounded-2xl bg-[#F6F5F3] p-5">
              <p className="font-medium">🔄 Tu as modifié ta DA ?</p>
              <p className="mt-1 text-[14px] text-muted-foreground">Le plus simple : télécharge à nouveau tes 2 fichiers et remplace les anciens. Ou envoie ce message à Claude Code :</p>
              <Out text={daUpdateCode(s)} copyLabel="Copier le message" onCopied={() => markDone("da")} />
            </div>
          </div>
        )}
        {s.styles.length >= 2 && <Note className="mt-5">Tu as {s.styles.length} styles enregistrés : ta DA les contient tous. Dans l&apos;onglet 4, tu choisis lequel utiliser.</Note>}
      </Card>
    </div>
  );
}
