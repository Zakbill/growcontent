"use client";
// Onglet 7 · Guide (PRD §9.2). Le guide complet HTML/PDF est hors périmètre.
import { ArrowDown, FolderOpen, MessageSquare, Plus } from "lucide-react";
import { RANGE_DOSSIER } from "@/lib/messages";
import { Card, Out, PageHeader, Step } from "@/components/studio/bits";

const VRAC = ["IMG_4021.mov", "capture pinterest.png", "logo final v3.png", "reel inspi.mp4", "cafe broll.mov", "police.ttf", "IMG_4022.mov", "moodboard.jpg"];
const DOSSIERS: [string, string][] = [
  ["01 Vidéos brutes", "Tes vidéos filmées face caméra ou en voix off."],
  ["02 B-roll", "Les petits plans d'illustration : objets, lieux, mains, ambiance."],
  ["03 Inspirations", "Ce qui vient d'ailleurs et t'inspire : captures Pinterest, Reels, TikTok, moodboards."],
  ["04 Logo et polices", "Ton logo, tes polices, tes palettes."],
  ["05 Vidéos finies", "Les vidéos montées par Claude, prêtes à publier."],
];

export default function Guide() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Ton guide"
        soft="pas à pas."
        help={false}
        intro="Tout ce qu'il faut savoir, même si tu n'as jamais utilisé Claude. Lis dans l'ordre la première fois, puis reviens ici quand tu bloques."
      />

      <Card title="1 · Claude, c'est quoi ?" help="Claude est une intelligence artificielle à qui tu parles comme à une assistante. Dans un Projet, il garde en mémoire ta base et ta DA : tu n'as plus à les répéter.">
        <div className="overflow-hidden rounded-2xl ring-1 ring-black/10">
          <div className="grid min-h-[280px] grid-cols-[150px_1fr] bg-[#FAF9F5] text-[13px]">
            <div className="space-y-2 border-r border-black/5 p-4">
              <p className="flex items-center gap-1.5 font-medium"><Plus className="size-3.5" /> Nouvelle conversation</p>
              <p className="flex items-center gap-1.5 rounded-lg bg-black/5 px-2 py-1 font-medium"><FolderOpen className="size-3.5" /> Projets</p>
              <p className="flex items-center gap-1.5 text-muted-foreground"><MessageSquare className="size-3.5" /> Récents</p>
            </div>
            <div className="flex flex-col gap-3 p-5">
              <p className="text-[16px] font-semibold">Mes vidéos</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-3 ring-1 ring-black/5">
                  <p className="font-medium">Instructions du projet</p>
                  <p className="text-muted-foreground">Colle ici ta base et ta DA…</p>
                </div>
                <div className="rounded-xl bg-white p-3 ring-1 ring-black/5">
                  <p className="font-medium">Fichiers du projet</p>
                  <p className="text-muted-foreground">Ajoute ici ton logo, tes polices, tes inspirations.</p>
                </div>
              </div>
              <div className="mt-auto rounded-xl bg-white px-4 py-3 text-muted-foreground ring-1 ring-black/10">Écris ou colle ton message ici…</div>
            </div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Step n={1} title="Crée ton compte sur claude.ai">L&apos;offre Pro est conseillée pour les vidéos.</Step>
          <Step n={2} title="Crée le projet « Mes vidéos »">Dans le menu Projets.</Step>
          <Step n={3} title="Colle ta base, puis ta DA">Dans les Instructions du projet.</Step>
          <Step n={4} title="Une conversation par vidéo">Chaque nouvelle vidéo, une nouvelle conversation dans le projet.</Step>
        </div>
      </Card>

      <Card title="2 · Claude ou Claude Code ?">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-[#F2E4F7]/60 p-5">
            <p className="font-semibold">Claude</p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#4b3a55]">Dans ton navigateur ou l&apos;appli. Tu colles tes messages, tu ajoutes tes vidéos. Le plus simple pour commencer.</p>
          </div>
          <div className="rounded-2xl bg-[#E3EEFC]/70 p-5">
            <p className="font-semibold">Claude Code 🚀</p>
            <p className="mt-1 text-[14px] leading-relaxed text-[#2F5C99]">Il travaille directement dans ton dossier de marque, avec ton CLAUDE.md et ton skill de montage. Plus puissant, un peu plus technique.</p>
          </div>
        </div>
        <p className="mt-4 text-[14px] text-muted-foreground">Tu ne sais pas ? Commence par Claude. Tu pourras passer à Claude Code plus tard, ton studio garde tout.</p>
      </Card>

      <Card title="3 · Donne tes vrais fichiers à Claude">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div className="rounded-2xl bg-[#F6F5F3] p-4">
            <p className="text-[13px] font-medium text-muted-foreground">Avant : tout en vrac</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {VRAC.map((f, i) => (
                <span key={f} className="rounded-lg bg-white px-2 py-1 text-[12px] ring-1 ring-black/5" style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>
                  {f}
                </span>
              ))}
            </div>
          </div>
          <span className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-[13px] font-medium text-white">
            <ArrowDown className="size-3.5 md:-rotate-90" /> Claude range
          </span>
          <div className="rounded-2xl bg-[#E3F1E6]/70 p-4">
            <p className="text-[13px] font-medium text-[#2F7A45]">Après : rangé par Claude</p>
            <p className="mt-2 text-[13px] font-semibold">📁 Mon contenu</p>
            <ul className="mt-1 space-y-0.5 pl-4 text-[13px]">
              {DOSSIERS.map(([d]) => (
                <li key={d}>📁 {d}</li>
              ))}
            </ul>
          </div>
        </div>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          {DOSSIERS.map(([d, t]) => (
            <div key={d}>
              <dt className="font-medium">{d}</dt>
              <dd className="text-[14px] text-muted-foreground">{t}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-[14px] font-medium">Le message pour faire ranger ton dossier :</p>
        <Out text={RANGE_DOSSIER} copyLabel="Copier le message" />
      </Card>
    </div>
  );
}
