import type { Metadata, Viewport } from "next";
import "@fontsource/anton";
import "@fontsource/archivo-black";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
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

export const viewport: Viewport = { themeColor: "#2a2420" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
