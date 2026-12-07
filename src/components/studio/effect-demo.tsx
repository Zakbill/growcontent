"use client";
// Démos animées des effets (vignettes ~160×110). Keyframes « d-* » dans globals.css.
import type { CSSProperties, ReactNode } from "react";

const loop = (name: string, dur = 2.4, extra = ""): CSSProperties => ({ animation: `${name} ${dur}s ${extra || "ease-in-out"} infinite` });

function Shot({ children, style }: { children?: ReactNode; style?: CSSProperties }) {
  return (
    <div className="mesh absolute inset-0 grid place-items-center" style={{ backgroundPosition: "40% 30%", ...style }}>
      {children}
    </div>
  );
}

export function EffectDemo({ id, color = "#FF5DA2", c2 = "#F4E6D8", c3 = "#1d1412", emoji = "🍒", cat, font }: { id: string; color?: string; c2?: string; c3?: string; emoji?: string; cat: string; font?: string }) {
  const c1 = { "--c1": color, "--m1": color, "--m2": c2, "--m3": c3, fontFamily: font } as CSSProperties;
  let inner: ReactNode;
  switch (id) {
    case "zoom":
      inner = <span className="text-[18px]">le mot <span className="w ml-1" style={loop("d-zoom")}>clé</span></span>;
      break;
    case "type":
    case "sclav":
      inner = <span className="overflow-hidden whitespace-nowrap border-r-2 border-white font-mono" style={{ width: "9ch", animation: "d-type 2.2s steps(9) infinite, d-caret .6s step-end infinite" }}>Écoute ça</span>;
      break;
    case "word":
    case "kara":
      inner = (
        <span className="flex gap-1">
          {["ça", "commence", "ce soir"].map((w, i) => (
            <span key={w} style={{ animation: `d-word 2.4s ${i * 0.35}s infinite both`, color: id === "kara" ? color : undefined }}>{w}</span>
          ))}
        </span>
      );
      break;
    case "hl":
      inner = <span>un mot <span style={{ backgroundImage: `linear-gradient(${color},${color})`, backgroundRepeat: "no-repeat", backgroundPosition: "0 85%", ...loop("d-hl") }}>important</span></span>;
      break;
    case "behind":
      inner = (
        <>
          <span className="absolute text-[40px] font-black tracking-tight text-white/90">VOGUE</span>
          <span className="relative mt-6 size-14 rounded-t-full bg-[#2a2521]" />
        </>
      );
      break;
    case "whoosh":
    case "swhoosh":
      inner = <span style={loop("d-slide", 2.2, "cubic-bezier(.2,.8,.2,1)")}>Nouveau ✦</span>;
      break;
    case "flash":
      inner = (
        <>
          <Shot />
          <span className="absolute inset-0 bg-white" style={loop("d-flash", 2)} />
        </>
      );
      break;
    case "zin":
      inner = <span className="size-10 rounded-full bg-white/80" style={loop("d-zin", 2.2)} />;
      break;
    case "swipe":
      inner = (
        <div className="absolute inset-0 flex w-[200%]" style={loop("d-swipe", 3)}>
          <div className="h-full w-1/2" style={{ background: "linear-gradient(135deg,#c9a98a,#7d6352)" }} />
          <div className="h-full w-1/2" style={{ background: "linear-gradient(135deg,#8fb3c4,#3e5f73)" }} />
        </div>
      );
      break;
    case "jump":
      inner = <span className="text-[13px]" style={loop("d-jump", 1.6, "steps(1)")}>🙂 coupe · coupe</span>;
      break;
    case "broll":
      inner = (
        <>
          <span>🙂 je te montre…</span>
          <span className="absolute right-3 bottom-3 grid h-12 w-16 place-items-center rounded-lg bg-[#f3e6d5] text-[20px]" style={loop("d-fade", 2.6)}>☕️</span>
        </>
      );
      break;
    case "slow":
    case "ken":
      inner = <Shot style={loop(id === "ken" ? "d-ken" : "d-slow", 4, "linear alternate")}>{id === "slow" ? "🌊" : "🏔️"}</Shot>;
      break;
    case "freeze":
    case "loupe":
      inner = (
        <>
          <span className="text-[26px]">💍</span>
          <span className="absolute size-14 rounded-full border-[3px]" style={{ borderColor: color, ...loop("d-ring", 2.4) }} />
        </>
      );
      break;
    case "panel":
      inner = <span className="absolute top-2 rounded-xl px-3 py-1.5 text-[12px]" style={{ background: color, ...loop("d-down", 2.8) }}>Étape 2</span>;
      break;
    case "cursor":
    case "sclic":
      inner = (
        <>
          <span className="h-14 w-24 rounded-lg bg-white/15" />
          <span className="absolute text-[18px]" style={loop("d-cursor", 2.4)}>➤</span>
        </>
      );
      break;
    case "list":
      inner = (
        <ul className="space-y-1 text-[12px]">
          {["Idée", "Script", "Tournage"].map((t, i) => (
            <li key={t} style={{ animation: `d-check 3s ${i * 0.7}s infinite both` }}>✓ {t}</li>
          ))}
        </ul>
      );
      break;
    case "zscreen":
      inner = (
        <span className="grid h-16 w-24 grid-cols-2 gap-1 rounded-md bg-white/15 p-1" style={loop("d-ken", 2, "ease-in-out alternate")}>
          <span className="rounded bg-white/40" />
          <span className="rounded" style={{ background: color }} />
          <span className="rounded bg-white/20" />
          <span className="rounded bg-white/20" />
        </span>
      );
      break;
    case "emoji":
    case "spop":
      inner = (
        <span>
          trop bien <span className="inline-block text-[22px]" style={loop("d-pop", 2.2)}>{id === "emoji" ? emoji : "💥"}</span>
        </span>
      );
      break;
    case "bar":
      inner = (
        <>
          <span>…</span>
          <span className="absolute top-0 left-0 h-1.5" style={{ background: color, ...loop("d-bar", 3, "linear") }} />
        </>
      );
      break;
    case "split":
      inner = (
        <div className="absolute inset-0 grid grid-cols-2 text-[12px]">
          <span className="grid place-items-center bg-[#6d625a]">avant</span>
          <span className="grid place-items-center" style={{ background: color }}>après</span>
        </div>
      );
      break;
    case "bw":
      inner = <Shot style={loop("d-bw", 3)}>🌸</Shot>;
      break;
    case "polaroid":
    case "sphoto":
      inner = (
        <span className="block bg-white" style={loop("d-pola", 3)}>
          <span className="block h-14 w-20" style={{ background: "linear-gradient(135deg,#e7b48f,#a06d55)" }} />
        </span>
      );
      break;
    case "shake":
      inner = <span className="text-[18px]" style={loop("d-shake", 2)}>QUOI ?!</span>;
      break;
    case "count":
      inner = <span className="text-[26px] tabular-nums" style={{ color }}>1 000</span>;
      break;
    case "neon":
      inner = <span className="text-[20px] text-[#ffd6f3]" style={loop("d-neon", 2.4)}>open</span>;
      break;
    case "bubble":
      inner = <span className="rounded-2xl rounded-bl-sm bg-white px-3 py-1.5 text-[13px] text-[#2a2521]" style={loop("d-pop", 2.6)}>Tu savais ?</span>;
      break;
    case "fade":
      inner = (
        <>
          <Shot />
          <Shot style={{ background: "linear-gradient(135deg,#8fb3c4,#3e5f73)", ...loop("d-fade", 3) }} />
        </>
      );
      break;
    case "blur":
      inner = <Shot style={loop("d-blur", 2.4)}>🌿</Shot>;
      break;
    case "wipe":
    case "spage":
      inner = <span className="absolute inset-0" style={{ background: color, ...loop("d-wipe", 2.4, "cubic-bezier(.6,0,.4,1)") }} />;
      break;
    case "fast":
      inner = <span className="text-[22px]" style={{ animation: "d-spin .6s linear infinite" }}>⏱</span>;
      break;
    case "rewind":
      inner = <span style={loop("d-rewind", 2.4)}>◀◀ 1 s</span>;
      break;
    case "loop":
      inner = <span className="text-[24px]" style={{ animation: "d-spin 2.4s linear infinite" }}>↻</span>;
      break;
    case "arrow":
      inner = (
        <>
          <span className="text-[22px]">🧴</span>
          <span className="absolute top-4 left-6 text-[22px]" style={{ color, ...loop("d-pop", 2.4) }}>↘</span>
        </>
      );
      break;
    case "drop":
      inner = <span className="h-12 w-20 rounded-md bg-white shadow-lg" style={loop("d-drop", 2.8)} />;
      break;
    case "postit":
      inner = <span className="rotate-[-5deg] bg-[#FFE45C] px-3 py-2 text-[12px] text-[#2a2521] shadow" style={loop("d-pop", 3)}>Bois de l&apos;eau !</span>;
      break;
    case "count3":
      inner = <span className="text-[30px]" style={{ color, ...loop("d-pop", 1, "steps(1)") }}>3</span>;
      break;
    case "grain":
      inner = (
        <Shot style={{ filter: "sepia(.5) contrast(1.1)" }}>
          <span className="absolute inset-[-10px] opacity-40" style={{ backgroundImage: "radial-gradient(#0004 1px, transparent 1px)", backgroundSize: "3px 3px", animation: "d-grain .3s steps(2) infinite" }} />
        </Shot>
      );
      break;
    case "gold":
      inner = <Shot style={{ background: "linear-gradient(135deg,#f5c77e,#b46a3c)" }}>☀️</Shot>;
      break;
    case "frame":
      inner = <Shot style={{ boxShadow: `inset 0 0 0 6px ${color}` }} />;
      break;
    case "spark":
      inner = (
        <>
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="absolute text-[14px]" style={{ left: `${20 + i * 18}%`, top: `${25 + (i % 2) * 35}%`, animation: `d-spark 1.6s ${i * 0.4}s infinite` }}>✦</span>
          ))}
        </>
      );
      break;
    default:
      inner =
        cat === "Sons" ? null : <span className="text-[13px] opacity-80">✦ ton effet</span>;
  }
  if (cat === "Sons" && !["swhoosh", "sclav", "spop", "sclic", "sphoto", "spage"].includes(id)) {
    inner = (
      <span className="flex h-10 items-center gap-1">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <span key={i} className="h-full w-1.5 rounded-full bg-white" style={{ animation: `d-wave .9s ${i * 0.1}s ease-in-out infinite` }} />
        ))}
      </span>
    );
  }
  return (
    <div className="demo mesh grain" style={c1} aria-hidden>
      {inner}
    </div>
  );
}
