"use client";
// Écran affiché à la place de l'erreur brute de Next.js.
import { useEffect } from "react";
import { Mascot } from "./mascot";
import { Button } from "@/components/ui/button";
import { STORAGE_KEY } from "@/mock/studio";

export function Oops({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  const restart = () => {
    if (!confirm("Effacer tes choix sur cet appareil et recommencer ?")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
    location.href = "/";
  };
  return (
    <div className="grid min-h-dvh place-items-center bg-[#F4F3F1] px-4 font-sans">
      <div className="max-w-md rounded-[32px] border border-black/5 bg-white p-8 text-center">
        <div className="flex justify-center">
          <Mascot size={96} still />
        </div>
        <h1 className="mt-4 text-[24px] font-semibold tracking-[-0.03em]">Oups, quelque chose a coincé 🍒</h1>
        <p className="mt-2 text-[14px] text-[#8a8680]">Pas de panique : tes choix sont gardés sur cet appareil. Réessaie, et si ça bloque encore, recommence à zéro.</p>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Button onClick={reset}>Réessayer</Button>
          <Button variant="outline" onClick={restart}>
            Recommencer
          </Button>
        </div>
      </div>
    </div>
  );
}
