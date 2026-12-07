"use client";
// Petites briques réutilisées par tous les onglets : en-tête, cartes, chips, blocs de sortie.
import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Check, Copy, Download, LifeBuoy } from "lucide-react";
import { cn } from "@/lib/utils";
import { copyText, downloadText } from "@/lib/browser";
import { Button } from "@/components/ui/button";

export function PageHeader({ kicker, title, soft, intro, help = true }: { kicker?: string; title: string; soft?: string; intro: string; help?: boolean }) {
  return (
    <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {kicker && <p className="mb-3 text-[13px] font-medium text-muted-foreground">{kicker}</p>}
        <h1 className="text-[40px] leading-[1.02] font-semibold tracking-[-0.045em] md:text-[52px]">
          {title}
          {soft && <span className="block text-soft">{soft}</span>}
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{intro}</p>
      </div>
      {help && (
        <Link href="/guide" className="inline-flex items-center gap-2 self-start rounded-full bg-white/70 px-4 py-2 text-[13px] font-medium ring-1 ring-black/5 hover:bg-white md:self-auto">
          <LifeBuoy className="size-4" /> Besoin d&apos;aide ?
        </Link>
      )}
    </header>
  );
}

export function Card({ title, help, children, className, id, tone }: { title?: ReactNode; help?: ReactNode; children: ReactNode; className?: string; id?: string; tone?: "bx" | "soft" }) {
  return (
    <section
      id={id}
      className={cn(
        "rounded-[28px] border border-black/5 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,.03)] md:p-7",
        tone === "bx" && "border-bx/25 ring-1 ring-bx/10",
        tone === "soft" && "bg-white/60",
        className,
      )}
    >
      {title && <h2 className="text-[19px] font-semibold tracking-[-0.02em]">{title}</h2>}
      {help && <p className="mt-1 text-[14px] leading-relaxed text-muted-foreground">{help}</p>}
      <div className={cn(title || help ? "mt-5" : "")}>{children}</div>
    </section>
  );
}

export function Chip({ on, onClick, children, className }: { on?: boolean; onClick?: () => void; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-medium transition-all active:scale-[0.97]",
        on ? "bg-foreground text-white shadow-sm" : "bg-[#F1F0EE] text-[#333] hover:bg-[#E9E7E4]",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Chips({ options, value, onChange }: { options: ReactNode[]; value: number | number[] | null; onChange: (i: number) => void }) {
  const isOn = (i: number) => (Array.isArray(value) ? value.includes(i) : value === i);
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <Chip key={i} on={isOn(i)} onClick={() => onChange(i)}>
          {o}
        </Chip>
      ))}
    </div>
  );
}

export function Field({ label, help, children }: { label: string; help?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-[14px] font-medium">{label}</span>
      {help && <span className="mt-0.5 block text-[13px] text-muted-foreground">{help}</span>}
      <div className="mt-2">{children}</div>
    </label>
  );
}

export const inputCls =
  "w-full rounded-2xl border border-black/10 bg-[#FAFAF9] px-4 py-3 text-[15px] outline-none transition focus:border-black/30 focus:bg-white placeholder:text-[#B4B0AA]";

export function Swatches({ colors, size = 22 }: { colors: string[]; size?: number }) {
  return (
    <span className="inline-flex -space-x-1.5">
      {colors.map((c, i) => (
        <span key={i} className="rounded-full ring-2 ring-white" style={{ background: c, width: size, height: size }} />
      ))}
    </span>
  );
}

/** Bouton « Copier » qui affiche « Copié ✓ » 1,5 s puis appelle onCopied. */
export function CopyButton({ text, label = "Copier", onCopied, variant = "default", className }: { text: string; label?: string; onCopied?: () => void; variant?: "default" | "outline"; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <Button
      variant={variant}
      className={className}
      onClick={async () => {
        await copyText(text);
        setOk(true);
        onCopied?.();
        setTimeout(() => setOk(false), 1500);
      }}
    >
      {ok ? <Check /> : <Copy />} {ok ? "Copié ✓" : label}
    </Button>
  );
}

export function DownloadButton({ text, filename, label = "Télécharger", onDone }: { text: string; filename: string; label?: string; onDone?: () => void }) {
  return (
    <Button
      variant="outline"
      onClick={() => {
        downloadText(text, filename);
        onDone?.();
      }}
    >
      <Download /> {label}
    </Button>
  );
}

/** Bloc de sortie : texte généré + boutons. */
export function Out({ text, copyLabel, onCopied, download, extra }: { text: string; copyLabel?: string; onCopied?: () => void; download?: { filename: string; label?: string }; extra?: ReactNode }) {
  return (
    <div className="mt-4">
      <pre className="max-h-[360px] overflow-auto whitespace-pre-wrap rounded-2xl bg-[#F6F5F3] p-5 font-sans text-[13.5px] leading-relaxed text-[#2b2926] ring-1 ring-black/5">{text}</pre>
      <div className="mt-3 flex flex-wrap gap-2">
        <CopyButton text={text} label={copyLabel} onCopied={onCopied} />
        {download && <DownloadButton text={text} filename={download.filename} label={download.label} onDone={onCopied} />}
        {extra}
      </div>
    </div>
  );
}

export function Step({ n, title, children }: { n: number | string; title: string; children?: ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-foreground text-[13px] font-semibold text-white">{n}</span>
      <div>
        <p className="font-medium">{title}</p>
        {children && <div className="mt-1 text-[14px] text-muted-foreground">{children}</div>}
      </div>
    </div>
  );
}

export function Note({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("rounded-2xl bg-[#FCE8D6]/60 px-4 py-3 text-[14px] leading-relaxed text-[#6b3f1d]", className)}>{children}</p>;
}
