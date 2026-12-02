import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TEO — Salary Reality Check",
  description: "Where do you really stand in Dubai? Six questions, 40 seconds.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

// lang/dir become locale-driven in Phase 3 (i18n + RTL).
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
