"use client";
// Aperçu en direct de la DA (vignette verticale, PRD §5.3).
import type { StudioState } from "@/types/studio";
import { FSTYLE, FW } from "@/mock/da";
import { colorsOf } from "@/lib/messages";
import { famOf } from "@/lib/fonts";

export function DaPreview({ s, width = 220 }: { s: StudioState; width?: number }) {
  const [c1, c2] = colorsOf(s);
  const title = s.titre.trim() || "Personne ne te verra construire.";
  const words = title.split(" ");
  const last = words.pop();
  const fam = famOf(s.font, s);
  return (
    <figure className="flex flex-col items-center gap-2">
      <div
        className="relative flex flex-col justify-between overflow-hidden rounded-[26px] p-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,.4)]"
        style={{ width, aspectRatio: "9 / 16", background: "linear-gradient(170deg,#b9a693,#5f4c3e)" }}
      >
        <p
          className="text-[24px] leading-[1.08]"
          style={{ fontFamily: fam, fontWeight: FW[s.font], color: c2, textShadow: "0 2px 12px rgba(0,0,0,.35)", ...FSTYLE[s.font] }}
        >
          {s.font === 0 ? (
            <>
              {words.join(" ")} <span style={{ fontFamily: "Georgia, serif", fontStyle: "italic", fontWeight: 400, color: c1 }}>{last}</span>
            </>
          ) : (
            title
          )}
        </p>
        <div className="mb-6 text-center text-[15px] font-semibold">
          {s.sub === 0 && (
            <span style={{ textShadow: "0 1px 6px rgba(0,0,0,.5)" }}>
              <span className="text-white">ça commence </span>
              <b className="text-[20px] font-extrabold" style={{ color: c2 }}>ce soir</b>
            </span>
          )}
          {s.sub === 1 && (
            <span className="rounded-lg px-2.5 py-1" style={{ background: c1, color: c2 }}>
              ça commence ce soir
            </span>
          )}
          {s.sub === 2 && <b className="text-[22px] font-black text-white" style={{ textShadow: "0 1px 8px rgba(0,0,0,.5)" }}>CE SOIR</b>}
        </div>
      </div>
      <figcaption className="text-[12px] text-muted-foreground">aperçu de ton style</figcaption>
    </figure>
  );
}
