import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Inter, Inter_Tight, IBM_Plex_Sans_Arabic } from "next/font/google";
import { I18nProvider } from "@/i18n/I18nProvider";
import { DEFAULT_LOCALE, LOCALE_COOKIE, dirOf, isLocale } from "@/i18n/config";
import { QuizProvider } from "@/lib/quiz/QuizProvider";
import "./globals.css";

// Body: clean grotesk. Display: heavy, tight grotesk for Wrapped-style headlines.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["800", "900"], variable: "--font-inter-tight", display: "swap" });
// Arabic: IBM Plex Sans Arabic (SIL Open Font License 1.1 — OK to bundle).
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "700"], variable: "--font-arabic", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MyVibe — What's your Dubai vibe?",
  description: "7 questions. 40 seconds. Find your Dubai vibe, then see what your friends are.",
  openGraph: {
    title: "MyVibe — What's your Dubai vibe?",
    description: "7 questions. 40 seconds. Find your Dubai vibe, then see what your friends are.",
    images: [{ url: "/api/og", width: 1200, height: 630 }],
  },
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const saved = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale = isLocale(saved) ? saved : DEFAULT_LOCALE;

  return (
    <html lang={locale} dir={dirOf(locale)} className={`${inter.variable} ${interTight.variable} ${plexArabic.variable}`}>
      <body className="antialiased">
        <I18nProvider initialLocale={locale}>
          <QuizProvider>{children}</QuizProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
