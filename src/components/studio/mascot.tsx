// Mascotte cerise détourée, animée (saut au survol). Animation dans globals.css.
import { cn } from "@/lib/utils";

export function Mascot({ size = 120, className, still }: { size?: number; className?: string; still?: boolean }) {
  return (
    <div className={cn("mascotte relative inline-block", className)} style={{ width: size, height: size }}>
      <div
        className={cn("absolute bottom-0 left-1/2 h-[10%] w-[60%] -translate-x-1/2 rounded-[50%] bg-black/15 blur-[3px]", !still && "ombre")}
        aria-hidden
      />
      <picture>
        <source srcSet="/mascotte-cerise.webp" type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/mascotte-cerise.png" alt="Cerise, la mascotte du studio" className={cn("relative h-[92%] w-full object-contain", !still && "cerise")} draggable={false} />
      </picture>
    </div>
  );
}
