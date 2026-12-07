// Charte graphique 7 pages, document HTML autonome et imprimable (PRD §4.3).
import type { StudioState } from "@/types/studio";
import { ACC, BK, NAMES, QUIZ, RYTHME_LABEL } from "@/mock/branding";
import { contrast, hexToRgb } from "@/lib/colors";

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export function ficheHTML(s: StudioState): string {
  if (!s.brand) return "";
  const { p, f, words, univ } = s.brand;
  const k = BK[p];
  const acc = ACC[f];
  const brand = s.bname.trim() || "Ma marque";
  const parts = brand.split(/\s+/);
  const initials = (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : brand.slice(0, 2)).toUpperCase();
  const last = parts.pop()!;
  const first = parts.join(" ");
  const size = brand.length <= 12 ? 64 : brand.length <= 20 ? 50 : 40;
  const [sig, fond, txt] = [k.colors[0].hex, k.colors.find((c) => c.role === "fond")?.hex ?? k.colors[1].hex, k.colors.find((c) => c.role.startsWith("textes"))?.hex ?? k.colors[2].hex];
  const energie = RYTHME_LABEL[s.brand.r];
  const ressenti = QUIZ[3].options.find((o) => o.f === f)?.label ?? "";
  const fams = [k.title, k.text, acc.family].map((x) => `family=${x.replace(/ /g, "+")}:ital,wght@0,400;0,700;1,400`).join("&");

  const pairs: [string, string, number][] = [];
  for (const a of k.colors) for (const b of k.colors) if (a.hex !== b.hex) {
    const c = contrast(a.hex, b.hex);
    if (c >= 4.5 && !pairs.some(([x, y]) => x === b.hex && y === a.hex)) pairs.push([a.hex, b.hex, c]);
  }

  const page = (n: string, title: string, sub: string, body: string) =>
    `<section class="pg"><div class="num">${n}</div><h2>${title}</h2><p class="sub">${sub}</p>${body}</section>`;

  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Identité visuelle · ${esc(brand)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${fams}&display=swap">
<style>
:root{--sig:${sig};--fond:${fond};--txt:${txt}}
*{box-sizing:border-box}body{margin:0;background:#eee;font-family:'${k.text}',system-ui,sans-serif;color:var(--txt)}
.pg{background:var(--fond);width:min(900px,100%);min-height:600px;margin:24px auto;padding:56px;position:relative;page-break-after:always;border-radius:6px}
h1,h2{font-family:'${k.title}',Georgia,serif;font-weight:400;margin:0}
h2{font-size:40px;margin-bottom:6px}.sub{opacity:.65;margin:0 0 32px}
.num{font-size:12px;letter-spacing:.2em;color:var(--sig);margin-bottom:12px}
.acc{font-family:'${acc.family}',cursive;font-style:${acc.style};font-weight:${acc.weight};color:var(--sig)}
.cover{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;min-height:700px}
.mono{width:120px;height:120px;border-radius:50%;border:1.5px solid var(--sig);display:grid;place-items:center;font-family:'${k.title}',serif;font-size:42px;color:var(--sig);margin-bottom:36px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px}
.sw{border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.08)}.sw div{height:110px}.sw p{margin:0;padding:10px 12px;font-size:13px;line-height:1.5}
.bar{display:flex;height:28px;border-radius:99px;overflow:hidden;margin:28px 0}
.pair{display:inline-flex;align-items:center;justify-content:center;padding:14px 20px;border-radius:12px;margin:0 10px 10px 0;font-weight:700}
.chips span{display:inline-block;border:1px solid var(--sig);border-radius:99px;padding:8px 16px;margin:0 8px 8px 0}
ul{padding-left:20px;line-height:1.9}.cols{display:grid;grid-template-columns:1fr 1fr;gap:32px}
.mock{border-radius:18px;padding:28px;min-height:220px;display:flex;flex-direction:column;justify-content:flex-end}
.phone{aspect-ratio:9/16;max-width:220px;border-radius:22px;padding:22px;display:flex;align-items:flex-end;font-family:'${k.title}',serif;font-size:26px}
@media print{body{background:none}.pg{margin:0;border-radius:0;width:100%}}
</style></head><body>
<section class="pg cover"><div class="mono">${esc(initials)}</div>
<h1 style="font-size:${size}px">${esc(first)} <span class="acc">${esc(last)}</span></h1>
<p class="sub" style="margin-top:14px">Identité visuelle · ${esc(NAMES[p])}</p></section>
${page("01 · L'ESSENCE", "Qui tu es, en un regard", "Ce que l'on doit ressentir en voyant ton contenu.",
  `<div class="chips">${words.map((w) => `<span>${esc(w)}</span>`).join("")}</div>
  <div class="cols" style="margin-top:28px"><div><b>Univers</b><p>${esc(univ)}</p><b>Énergie</b><p>${energie}</p></div>
  <div><b>Ressenti</b><p>${esc(ressenti)}</p><b>Mood</b><p>${k.mood.join(" · ")}</p></div></div>`)}
${page("02 · PALETTE", "Tes couleurs", "Cinq couleurs, et leur juste place.",
  `<div class="grid">${k.colors.map((c) => `<div class="sw"><div style="background:${c.hex}"></div><p><b>${c.name}</b><br>${c.hex}<br>RVB ${hexToRgb(c.hex).join(", ")}<br>${c.role} · ${c.part} %</p></div>`).join("")}</div>
  <div class="bar">${k.colors.map((c) => `<div style="background:${c.hex};flex:${c.part}"></div>`).join("")}</div>
  <b>Les associations qui se lisent bien</b><div style="margin-top:12px">${pairs.slice(0, 6).map(([a, b]) => `<span class="pair" style="background:${a};color:${b}">Aa</span>`).join("")}</div>`)}
${page("03 · TYPOGRAPHIE", "Tes polices", "Une pour les titres, une pour l'accent, une pour le texte.",
  `<p style="font-family:'${k.title}',serif;font-size:48px;margin:0">Titre · ${k.title}</p>
  <p class="acc" style="font-size:40px;margin:18px 0">Mot d'accent · ${acc.family}</p>
  <p style="font-size:18px;max-width:560px;line-height:1.6">Texte · ${k.text}. Une police simple et lisible pour tes légendes, tes sous-titres et tes slides.</p>`)}
${page("04 · LOGO", "Ton logo et tes éléments", "Un monogramme, un signe, et c'est toi.",
  `<div class="cols"><div class="mock" style="background:var(--sig);color:var(--fond);align-items:center;justify-content:center"><div style="font-family:'${k.title}',serif;font-size:64px">${esc(initials)}</div></div>
  <div class="mock" style="background:#fff;align-items:center;justify-content:center"><div style="font-size:72px;color:var(--sig)">${k.sign}</div><p>Ton signe, à glisser dans tes visuels.</p></div></div>`)}
${page("05 · EN VRAI", "Ton identité en vrai", "À quoi ressemblent tes contenus.",
  `<div class="cols"><div class="phone" style="background:var(--sig);color:var(--fond)">Personne ne te verra <span class="acc" style="color:var(--fond)">construire</span></div>
  <div class="phone" style="background:#fff;color:var(--txt);border:1px solid #0001">Mes 3 conseils <span class="acc">${k.sign}</span></div></div>`)}
${page("06 · À FAIRE, À ÉVITER", "Tes règles", "Pour rester reconnaissable.",
  `<div class="cols"><div><b>À faire</b><ul>${k.dos.map((d) => `<li>${d}</li>`).join("")}</ul></div><div><b>À éviter</b><ul>${k.donts.map((d) => `<li>${d}</li>`).join("")}</ul></div></div>`)}
${page("07 · PHOTO", "Ta direction photo", "Ce que l'on voit dans tes images.", `<ul>${k.photo.map((d) => `<li>${d}</li>`).join("")}</ul>`)}
</body></html>`;
}
