import type { Metadata, Viewport } from "next";
import "@fontsource/anton";
import "@fontsource/archivo-black";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Cursor } from "@/components/ui/Cursor";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.links.website),
  title: "Preethika Miryala — Portfolio 2026",
  description: site.intro,
  authors: [{ name: site.name }],
  keywords: ["Preethika Miryala", "software development", "AI", "automation", "portfolio", "Hyderabad"],
  openGraph: {
    title: "Preethika Miryala — Portfolio 2026",
    description: site.intro,
    type: "website",
    url: site.links.website,
  },
  twitter: { card: "summary", title: "Preethika Miryala — Portfolio 2026", description: site.intro },
};

export const viewport: Viewport = { themeColor: "#F8F7F3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="label sr-only focus:not-sr-only fixed left-3 top-3 z-[100] bg-ink px-3 py-2 text-ivory"
        >
          Skip to content
        </a>
        <SmoothScroll>{children}</SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
