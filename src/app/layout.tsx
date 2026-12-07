import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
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
