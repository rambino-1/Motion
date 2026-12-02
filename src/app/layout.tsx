import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

// Body: clean grotesk. Display: heavy, tight grotesk for Wrapped-style headlines.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["800", "900"],
  variable: "--font-inter-tight",
  display: "swap",
});
// Arabic: IBM Plex Sans Arabic (SIL Open Font License 1.1 — OK to bundle).
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TEO — Salary Reality Check",
  description: "Where do you really stand in Dubai? Six questions, 40 seconds.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

// lang/dir become locale-driven in Phase 3 (i18n + RTL).
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${interTight.variable} ${plexArabic.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
