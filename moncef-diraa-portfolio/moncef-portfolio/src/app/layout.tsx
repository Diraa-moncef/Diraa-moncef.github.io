import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://example.github.io"; // TODO: votre URL GitHub Pages
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${profile.name} — ${profile.tagline}`,
  description:
    "Portfolio de Moncef DIRAA, élève ingénieur en cybersécurité : red teaming, pentest web/API, Active Directory, SOC et détection. Disponible pour un stage PFE.",
  keywords: ["Moncef DIRAA", "cybersécurité", "red team", "pentest", "SOC", "Active Directory", "eJPT", "EMSI", "Maroc", "stage PFE"],
  authors: [{ name: profile.name }],
  openGraph: {
    title: `${profile.name} — Red Team · Pentest · SOC`,
    description: profile.intro,
    type: "profile",
    images: [{ url: `${base}/og.jpg`, width: 630, height: 330 }],
  },
  twitter: { card: "summary_large_image", title: profile.name, description: profile.tagline },
  icons: { icon: `${base}/favicon.svg` },
};

export const viewport: Viewport = { themeColor: "#07070a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className="noise">{children}</body>
    </html>
  );
}
