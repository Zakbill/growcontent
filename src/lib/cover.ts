// Couverture PNG 1080×1920 via canvas (PRD §8.1).
import type { StudioState } from "@/types/studio";
import { FW } from "@/mock/da";
import { famOf } from "@/lib/fonts";
import { colorsOf, coverTitle } from "@/lib/messages";

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

export async function coverPNG(s: StudioState, img: HTMLImageElement | null): Promise<Blob | null> {
  const W = 1080;
  const H = 1920;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d")!;
  const [c1, c2] = colorsOf(s);
  let color = c2;
  if (s.cbg === 0) {
    if (img) {
      const r = Math.max(W / img.width, H / img.height);
      const w = img.width * r;
      const h = img.height * r;
      ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#cdb9a2");
      g.addColorStop(1, "#6e5a4a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
    ctx.fillStyle = "rgba(0,0,0,.28)";
    ctx.fillRect(0, 0, W, H);
  } else if (s.cbg === 1) {
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = c2;
    ctx.fillRect(0, 0, W, H);
    color = c1;
  }
  try {
    await document.fonts.ready;
  } catch {}
  const title = coverTitle(s);
  let size = 130;
  let lines: string[] = [];
  for (; size >= 48; size -= 6) {
    ctx.font = `${FW[s.font]} ${size}px ${famOf(s.font, s)}`;
    lines = wrap(ctx, title, 840);
    const tooWide = lines.some((l) => ctx.measureText(l).width > 840);
    if (lines.length * size * 1.1 <= 700 && !tooWide) break;
  }
  size = Math.max(size, 48);
  ctx.font = `${FW[s.font]} ${size}px ${famOf(s.font, s)}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  if (s.cbg === 0) {
    ctx.shadowColor = "rgba(0,0,0,.45)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 4;
  }
  const lh = size * 1.1;
  const y0 = H / 2 - ((lines.length - 1) * lh) / 2;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, y0 + i * lh));
  return new Promise((res) => cv.toBlob((b) => res(b), "image/png"));
}
