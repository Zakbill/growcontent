// Polices de la DA : famille CSS active (dont la police importée) et chargement de la police perso.
import type { StudioState } from "@/types/studio";
import { FFAM, FONT_CHOICES, INTER } from "@/mock/da";

export function famOf(font: number, s: Pick<StudioState, "mfGoogle" | "mfData">): string {
  if (font === 8 && s.mfGoogle && !s.mfData) return `'${s.mfGoogle}', system-ui, sans-serif`;
  return FFAM[font];
}

let loadedData = "";
let loadedGoogle = "";

/** Charge la police importée (fichier en dataURL → FontFace « MaPolice ») ou la police Google. */
export async function ensureCustomFont(s: Pick<StudioState, "mfGoogle" | "mfData">) {
  if (typeof document === "undefined") return;
  if (s.mfData && s.mfData !== loadedData) {
    try {
      const ff = new FontFace("MaPolice", `url(${s.mfData})`);
      await ff.load();
      document.fonts.add(ff);
      loadedData = s.mfData;
    } catch {}
  }
  if (s.mfGoogle && s.mfGoogle !== loadedGoogle) {
    const id = "gwc-google-font";
    document.getElementById(id)?.remove();
    const l = document.createElement("link");
    l.id = id;
    l.rel = "stylesheet";
    l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(s.mfGoogle).replace(/%20/g, "+")}:wght@400;700&display=swap`;
    document.head.appendChild(l);
    loadedGoogle = s.mfGoogle;
  }
}

export function textFam(i: number): string {
  return i < 0 ? INTER : FONT_CHOICES[i].css;
}
