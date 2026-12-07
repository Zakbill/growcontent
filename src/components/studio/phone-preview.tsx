"use client";
import type { CSSProperties } from "react";
// Aperçu réaliste : un téléphone 9:16 façon Reel, qui joue ta DA en direct
// (palette, polices, sous-titres, effets). Trois vues : Reel, Couverture, Carrousel.
import { useEffect, useState } from "react";
import { Bookmark, Heart, MessageCircle, Music2, Send } from "lucide-react";
import type { StudioState } from "@/types/studio";
import { FSTYLE, FW } from "@/mock/da";
import { colorsOf } from "@/lib/messages";
import { famOf, textFam } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const LINES: [string, string][] = [
  ["ça commence", "ce soir"],
  ["personne ne te verra", "construire"],
  ["et pourtant", "tout change"],
];

function Scene({ type, c1, c2, c3, ken }: { type: number; c1: string; c2: string; c3: string; ken: boolean }) {
  // Fond « filmé » : dégradé chaud + formes floues qui bougent doucement, puis le sujet.
  return (
    <div className={cn("absolute inset-0", ken && "pp-ken")}>
      <div className="mesh absolute inset-0" style={{ "--m1": c1, "--m2": c2, "--m3": c3 } as CSSProperties} />
      <div className="pp-blob absolute -top-10 -left-10 size-48 rounded-full opacity-60 blur-2xl" style={{ background: c1 }} />
      <div className="pp-blob2 absolute right-[-30px] bottom-24 size-40 rounded-full opacity-40 blur-2xl" style={{ background: c2 }} />
      {type === 0 && (
        // silhouette face caméra
        <div className="pp-breathe absolute bottom-0 left-1/2 w-[78%] -translate-x-1/2">
          <div className="mx-auto aspect-square w-[42%] rounded-full" style={{ background: "linear-gradient(160deg,#e9c9b4,#b98c74)" }} />
          <div className="mx-auto -mt-[6%] h-[120px] w-full rounded-t-[48%]" style={{ background: `linear-gradient(180deg, ${c1}, #1d1412)` }} />
        </div>
      )}
      {type === 1 && (
        // mains + écran (faceless)
        <div className="absolute bottom-[18%] left-1/2 w-[80%] -translate-x-1/2">
          <div className="aspect-[16/10] rounded-xl border-4 border-[#1b1b1b] bg-[#f6f3ee] p-2 shadow-xl">
            <div className="h-2 w-1/2 rounded" style={{ background: c1 }} />
            <div className="mt-1.5 h-1.5 w-3/4 rounded bg-black/15" />
            <div className="mt-1 h-1.5 w-2/3 rounded bg-black/10" />
          </div>
          <div className="pp-hand absolute -bottom-6 left-[55%] h-10 w-8 rounded-full" style={{ background: "linear-gradient(160deg,#e9c9b4,#b98c74)" }} />
        </div>
      )}
      {type === 2 && (
        // plans lifestyle : tasse + fenêtre
        <>
          <div className="absolute top-[22%] right-[12%] h-[34%] w-[38%] rounded-t-full border-[6px] border-white/40" />
          <div className="absolute bottom-[16%] left-[18%] h-14 w-12 rounded-b-2xl rounded-t-md bg-[#f3ece4] shadow-lg">
            <div className="pp-steam absolute -top-6 left-3 h-6 w-1.5 rounded-full bg-white/50 blur-[1px]" />
          </div>
        </>
      )}
    </div>
  );
}

export function PhonePreview({ s, width = 260 }: { s: StudioState; width?: number }) {
  const [view, setView] = useState<"reel" | "cover" | "carousel">("reel");
  const [line, setLine] = useState(0);
  const [c1, c2, c3] = colorsOf(s);
  const fx = new Set(s.fx);
  const title = s.titre.trim() || "Personne ne te verra construire.";
  const tFam = famOf(s.font, s);
  const tStyle = { fontFamily: tFam, fontWeight: FW[s.font], ...FSTYLE[s.font] };
  const bFam = textFam(s.font2 ?? -1);
  const speed = [1400, 1900, 2600][s.rythme] ?? 1900;

  useEffect(() => {
    const id = setInterval(() => setLine((l) => (l + 1) % LINES.length), speed);
    return () => clearInterval(id);
  }, [speed]);

  const [a, kw] = LINES[line];
  const words = title.split(" ");
  const last = words.pop();

  const filter = [fx.has("gold") ? "sepia(.25) saturate(1.2)" : "", fx.has("bw") ? "" : ""].join(" ").trim() || undefined;

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-4">
      <div className="inline-flex rounded-full bg-[#F1F0EE] p-1 text-[13px] font-medium">
        {(
          [
            ["reel", "Reel"],
            ["cover", "Couverture"],
            ["carousel", "Carrousel"],
          ] as const
        ).map(([k, l]) => (
          <button key={k} onClick={() => setView(k)} className={cn("rounded-full px-3 py-1.5 transition", view === k ? "bg-white shadow-sm" : "text-muted-foreground")}>
            {l}
          </button>
        ))}
      </div>

      {/* Téléphone */}
      <div className="relative rounded-[46px] bg-[#0d0d0d] p-[10px] shadow-[0_30px_80px_-25px_rgba(0,0,0,.55)] ring-1 ring-black/40" style={{ width, maxWidth: "100%" }}>
        <div className="relative overflow-hidden rounded-[38px]" style={{ aspectRatio: "9 / 19.5" }}>
          {view === "reel" && (
            <div className={cn("absolute inset-0", fx.has("bw") && "pp-bw")} style={{ filter }}>
              <Scene type={s.type} c1={c1} c2={c2} c3={c3} ken={fx.has("ken")} />
              <div className="grain-layer" />
              {fx.has("grain") && <div className="pp-grain pointer-events-none absolute inset-[-20px] opacity-30" />}
              {fx.has("flash") && <div className="pp-flash pointer-events-none absolute inset-0 bg-white" />}
              {fx.has("frame") && <div className="pointer-events-none absolute inset-0 rounded-[38px]" style={{ boxShadow: `inset 0 0 0 7px ${c1}` }} />}

              {/* Barre d'état + onglets Reels */}
              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-white">
                <span>9:41</span>
                <span className="h-5 w-20 rounded-full bg-black" />
                <span>5G ▮</span>
              </div>
              {fx.has("bar") && (
                <div className="absolute inset-x-4 top-10 h-1 overflow-hidden rounded-full bg-white/25">
                  <div className="pp-bar h-full" style={{ background: c1 }} />
                </div>
              )}
              <p className="absolute top-12 left-0 w-full text-center text-[12px] font-semibold text-white/90">Reels</p>

              {/* Accroche (police de titre) */}
              <div className="absolute inset-x-5 top-[17%]">
                <p
                  key={`${s.font}-${title}`}
                  className={cn("text-[26px] leading-[1.02]", fx.has("type") ? "pp-type" : "pp-rise", fx.has("neon") && "pp-neon")}
                  style={{ ...tStyle, color: c2, textShadow: "0 2px 14px rgba(0,0,0,.35)" }}
                >
                  {s.font === 0 ? (
                    <>
                      {words.join(" ")} <em className="not-italic" style={{ fontStyle: "italic", color: c1, textShadow: "0 1px 10px rgba(255,255,255,.25)" }}>{last}</em>
                    </>
                  ) : (
                    title
                  )}
                </p>
              </div>

              {/* Sous-titres animés (police de texte) */}
              <div className="absolute inset-x-4 bottom-[26%] text-center" style={{ fontFamily: bFam }}>
                {s.sub === 0 && (
                  <p key={line} className="pp-sub text-[16px] font-semibold text-white" style={{ textShadow: "0 1px 8px rgba(0,0,0,.6)" }}>
                    {a}{" "}
                    <span
                      className={cn("inline-block text-[22px] font-extrabold", fx.has("zoom") && "pp-zoom", fx.has("shake") && "pp-shake")}
                      style={{ color: c2, ...(fx.has("hl") ? { backgroundImage: `linear-gradient(${c1},${c1})`, backgroundSize: "100% 40%", backgroundRepeat: "no-repeat", backgroundPosition: "0 85%" } : {}) }}
                    >
                      {kw}
                    </span>
                    {fx.has("emoji") && <span className="pp-pop ml-1 inline-block text-[20px]">{s.opt.emoji || "🍒"}</span>}
                  </p>
                )}
                {s.sub === 1 && (
                  <p key={line} className="pp-sub inline-block rounded-xl px-3 py-1.5 text-[15px] font-semibold" style={{ background: c1, color: c2 }}>
                    {a} {kw}
                    {fx.has("emoji") && <span className="pp-pop ml-1 inline-block">{s.opt.emoji || "🍒"}</span>}
                  </p>
                )}
                {s.sub === 2 && (
                  <p key={line} className="flex flex-wrap justify-center gap-x-1.5 text-[22px] font-black text-white uppercase" style={{ textShadow: "0 2px 10px rgba(0,0,0,.55)" }}>
                    {`${a} ${kw}`.split(" ").map((w, i) => (
                      <span key={i} className="pp-word" style={{ animationDelay: `${i * 0.18}s`, color: w === kw.split(" ")[0] ? c2 : undefined }}>
                        {w}
                      </span>
                    ))}
                  </p>
                )}
              </div>

              {/* Colonne d'actions */}
              <div className="absolute right-3 bottom-[22%] flex flex-col items-center gap-4 text-white">
                {[Heart, MessageCircle, Send, Bookmark].map((I, i) => (
                  <span key={i} className="flex flex-col items-center gap-0.5 text-[9px] font-semibold">
                    <I className="size-5" strokeWidth={2.2} />
                    {["12,4k", "318", "", ""][i]}
                  </span>
                ))}
              </div>

              {/* Légende */}
              <div className="absolute inset-x-4 bottom-5 text-white" style={{ fontFamily: bFam }}>
                <div className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-full text-[11px] font-bold" style={{ background: c1, color: c2 }}>
                    {(s.bname || s.prenom || "Toi").slice(0, 1).toUpperCase()}
                  </span>
                  <span className="text-[12px] font-semibold">@{(s.bname || s.prenom || "ta_marque").toLowerCase().replace(/\s+/g, "_")}</span>
                  <span className="rounded-md border border-white/60 px-1.5 text-[10px]">Suivre</span>
                </div>
                <p className="mt-1.5 line-clamp-1 text-[11px] text-white/90">{s.mots ? `${s.mots} · ` : ""}Ma nouvelle vidéo ✨</p>
                <p className="mt-1 flex items-center gap-1 text-[10px] text-white/80">
                  <Music2 className="size-3" /> Son original
                </p>
              </div>
            </div>
          )}

          {view === "cover" && (
            <div className={cn("absolute inset-0 grid place-items-center overflow-hidden p-6 text-center", s.cbg === 2 ? "mesh-light" : "mesh")} style={{ "--m1": c1, "--m2": c2, "--m3": s.cbg === 1 ? c1 : c3 } as CSSProperties}>
              <div className={cn("grain-layer", s.cbg === 2 && "grain-dark")} />
              <p className="pp-rise text-[30px] leading-[1.05]" style={{ ...tStyle, color: s.cbg === 2 ? c1 : c2 }}>
                {(s.ctitre || s.titre || "Ton titre ici").trim()}
              </p>
            </div>
          )}

          {view === "carousel" && (
            <div className="mesh-light absolute inset-0 flex flex-col overflow-hidden p-5" style={{ "--m1": c1, "--m2": c2, "--m3": c3 } as CSSProperties}>
              <div className="grain-layer grain-dark" />
              <div className="flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="h-1 flex-1 rounded-full" style={{ background: i === 0 ? c1 : `${c3}33` }} />
                ))}
              </div>
              <p className="mt-auto text-[12px] font-semibold tracking-[0.2em] uppercase" style={{ color: c1, fontFamily: bFam }}>
                1 / 7
              </p>
              <p className="pp-rise mt-2 text-[30px] leading-[1.02]" style={{ ...tStyle, color: c3 }}>
                {title}
              </p>
              <p className="mt-3 text-[13px] leading-snug" style={{ color: c3, fontFamily: bFam, opacity: 0.8 }}>
                Une idée par slide, des phrases courtes, la même mise en page.
              </p>
              <span className="mt-6 mb-2 self-end rounded-full px-3 py-1 text-[12px] font-semibold" style={{ background: c1, color: c2, fontFamily: bFam }}>
                Glisse →
              </span>
            </div>
          )}
        </div>
      </div>
      <p className="text-[12px] text-muted-foreground">aperçu de ton style, en direct</p>
    </div>
  );
}
