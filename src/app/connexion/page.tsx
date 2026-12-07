"use client";
// Connexion simulée par code e-mail : aucun e-mail n'est envoyé, le code de démo est affiché.
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Mascot } from "@/components/studio/mascot";
import { inputCls } from "@/components/studio/bits";
import { DEMO_CODE } from "@/mock/studio";
import { setSession, useStudio } from "@/lib/store";

export default function Connexion() {
  const router = useRouter();
  const { s } = useStudio();
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");

  const sendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setErr("Vérifie ton adresse e-mail 🍒");
    setErr("");
    setStep("code");
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim() !== DEMO_CODE) return setErr("Ce code ne marche pas. Réessaie 🍒");
    setSession(email.trim());
    router.replace(s.onboarding.done ? "/" : "/bienvenue");
  };

  return (
    <div className="relative grid min-h-dvh place-items-center px-4">
      <div className="halo pointer-events-none fixed inset-x-0 top-0 h-[520px]" aria-hidden />
      <div className="enter relative w-full max-w-[420px] rounded-[32px] border border-black/5 bg-white/85 p-8 shadow-[0_20px_60px_-20px_rgba(0,0,0,.15)] backdrop-blur">
        <div className="flex justify-center">
          <Mascot size={110} />
        </div>
        <h1 className="mt-4 text-center text-[30px] leading-tight font-semibold tracking-[-0.04em]">
          <span className="text-bx">Grow</span>Content Studio
        </h1>
        <p className="mt-2 text-center text-[14px] text-muted-foreground">par GroWithCarlita 🍒</p>

        {step === "email" ? (
          <form onSubmit={sendCode} className="mt-8 space-y-3">
            <label className="block text-[14px] font-medium">Ton e-mail</label>
            <input className={inputCls} type="email" autoFocus placeholder="toi@exemple.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
            {err && <p className="text-[13px] text-bx">{err}</p>}
            <Button className="w-full" type="submit">
              <Mail /> Recevoir mon code
            </Button>
          </form>
        ) : (
          <form onSubmit={verify} className="mt-8 space-y-3">
            <p className="text-[14px] text-muted-foreground">
              On t&apos;a envoyé un code à <b className="text-foreground">{email}</b>.
            </p>
            <p className="rounded-2xl bg-[#E3EEFC] px-4 py-3 text-[13px] text-[#2F5C99]">
              Version de démo : aucun e-mail n&apos;est envoyé. Ton code est <b>{DEMO_CODE}</b>.
            </p>
            <input
              className={`${inputCls} text-center text-[22px] tracking-[0.5em]`}
              inputMode="numeric"
              maxLength={6}
              autoFocus
              placeholder="••••••"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
            />
            {err && <p className="text-[13px] text-bx">{err}</p>}
            <Button className="w-full" type="submit">
              Entrer dans mon studio <ArrowRight />
            </Button>
            <button type="button" onClick={() => (setStep("email"), setCode(""), setErr(""))} className="w-full text-center text-[13px] text-muted-foreground underline">
              Changer d&apos;adresse
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
