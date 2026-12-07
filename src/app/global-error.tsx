"use client";
import "@fontsource-variable/inter";
import "./globals.css";
import { Oops } from "@/components/studio/oops";

export default function GlobalError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body>
        <Oops {...props} />
      </body>
    </html>
  );
}
