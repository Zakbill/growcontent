import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
// Polices de la DA (8 polices Google Fonts tendance 2026, auto-hébergées), téléchargées seulement quand elles s'affichent.
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/caveat";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/unbounded";
import "@fontsource-variable/syne";
import "@fontsource/anton";
import "./globals.css";
import { StudioProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "GrowContent Studio",
  description: "Trouve ton branding, choisis ta DA et tes effets, et laisse Claude créer tes contenus.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F4F3F1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <StudioProvider>{children}</StudioProvider>
      </body>
    </html>
  );
}
