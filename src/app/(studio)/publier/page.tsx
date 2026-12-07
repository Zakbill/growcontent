"use client";
// Onglet 5 · Publier (PRD §8).
import { useState } from "react";
import { Download } from "lucide-react";
import { useStudio } from "@/lib/store";
import { colorsOf, couvertureMessage, coverTitle, declinaisonsMessage, legendeMessage } from "@/lib/messages";
import { coverPNG } from "@/lib/cover";
import { downloadBlob } from "@/lib/browser";
import { famOf } from "@/lib/fonts";
import { FSTYLE, FW } from "@/mock/da";
import { COVER_BG, CTA_T, DEC } from "@/mock/video";
import { Card, Chips, Field, inputCls, Note, Out, PageHeader } from "@/components/studio/bits";
import { Button } from "@/components/ui/button";

export default function Publier() {
  const { s, set, markDone } = useStudio();
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [imgUrl, setImgUrl] = useState("");
  const [c1, c2] = colorsOf(s);
  const title = coverTitle(s);
  const words = title.split(" ");
  const last = words.pop();

  const onImg = (f?: File) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => {
      setImg(im);
      setImgUrl(url);
    };
    im.src = url;
  };

  const download = async () => {
    const blob = await coverPNG(s, s.cbg === 0 ? img : null);
    if (blob) {
      downloadBlob(blob, "couverture.png");
      markDone("cov");
    }
  };

  const thumbs = [
    { bg: imgUrl ? `center/cover url(${imgUrl})` : "linear-gradient(180deg,#cdb9a2,#6e5a4a)", color: c2, shadow: true, border: "none", veil: true },
    { bg: c1, color: c2, shadow: false, border: "none", veil: false },
    { bg: c2, color: c1, shadow: false, border: "1px solid #e8dfcc", veil: false },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Publier," soft="partout, en une fois." intro="Ta vidéo est montée ? Prépare ta couverture, ta légende et tes autres formats. Tu peux télécharger ta couverture en image, prête à poster." />

      <Card title="1 · Ta couverture" help="C'est elle qu'on voit sur ton profil : c'est elle qui donne envie de cliquer.">
        <Field label="Titre de ta couverture">
          <input className={inputCls} placeholder={s.titre || "Ton titre ici"} value={s.ctitre} onChange={(e) => set({ ctitre: e.target.value })} />
        </Field>
        <div className="mt-5">
          <p className="text-[14px] font-medium">Fond</p>
          <div className="mt-2">
            <Chips options={COVER_BG} value={s.cbg} onChange={(i) => set({ cbg: i })} />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-4">
          {thumbs.map((t, i) => (
            <button
              key={i}
              onClick={() => set({ cbg: i })}
              className="relative grid w-[130px] place-items-center overflow-hidden rounded-2xl p-3 text-center transition"
              style={{ aspectRatio: "9/16", background: t.bg, border: t.border, opacity: s.cbg === i ? 1 : 0.45 }}
              aria-label={COVER_BG[i]}
            >
              {t.veil && <span className="absolute inset-0 bg-black/30" />}
              <span
                className="relative text-[17px] leading-[1.1]"
                style={{ color: t.color, fontFamily: famOf(s.font, s), fontWeight: FW[s.font], textShadow: t.shadow ? "0 2px 10px rgba(0,0,0,.4)" : undefined, ...FSTYLE[s.font] }}
              >
                {words.join(" ")} <span style={{ fontWeight: 400 }}>{last}</span>
              </span>
            </button>
          ))}
        </div>
        {s.cbg === 0 && (
          <div className="mt-4">
            <Field label="Ta photo de fond (une image de ta vidéo)">
              <input type="file" accept="image/*" className="text-[14px]" onChange={(e) => onImg(e.target.files?.[0])} />
            </Field>
          </div>
        )}
        <Button className="mt-5" onClick={download}>
          <Download /> Télécharger ma couverture (image prête à poster)
        </Button>
        <Note className="mt-4">💡 Varie tes fonds d&apos;une vidéo à l&apos;autre : ton profil respire, et on a envie de tout regarder.</Note>
        <p className="mt-5 text-[14px] font-medium">Ou demande-la à Claude :</p>
        <Out text={couvertureMessage(s)} copyLabel="Copier le message couverture" />
      </Card>

      <Card title="2 · Ta légende" help="Claude écrit ta légende à partir de ce que tu dis dans ta vidéo : tu n'as rien à réexpliquer. Colle ce message juste après le montage, dans la même conversation.">
        <Field label="Ton sujet (facultatif)">
          <input className={inputCls} value={s.sujet} onChange={(e) => set({ sujet: e.target.value })} />
        </Field>
        <div className="mt-4">
          <p className="text-[14px] font-medium">L&apos;action demandée</p>
          <div className="mt-2">
            <Chips options={CTA_T} value={s.ctaT} onChange={(i) => set({ ctaT: i })} />
          </div>
          {s.ctaT === 0 && <input className={`${inputCls} mt-3`} placeholder="Ton mot-clé" value={s.mot} onChange={(e) => set({ mot: e.target.value })} />}
        </div>
        <Out text={legendeMessage(s)} copyLabel="Copier le message légende" />
      </Card>

      <Card title="3 · Une vidéo, partout" help="Un seul tournage, plusieurs publications. Coche où tu veux la publier.">
        <Chips options={DEC.map((d) => d[0])} value={s.dec} onChange={(i) => set({ dec: s.dec.includes(i) ? s.dec.filter((x) => x !== i) : [...s.dec, i] })} />
        <Out text={declinaisonsMessage(s)} copyLabel="Copier le message formats" />
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card title="Ton ordre de publication">
          <ol className="list-decimal space-y-1.5 pl-5 text-[15px]">
            <li>Claude monte ta vidéo (onglet 4).</li>
            <li>Il crée ta couverture.</li>
            <li>Il écrit ta légende.</li>
            <li>Il prépare tes autres formats.</li>
            <li>Tu ajoutes ta musique dans l&apos;appli et tu publies.</li>
          </ol>
        </Card>
        <Card title="Rappel">
          <p className="text-[15px] leading-relaxed">Une seule action demandée par légende. Si tu demandes tout (commente, partage, abonne-toi), on ne fait rien.</p>
        </Card>
      </div>
    </div>
  );
}
