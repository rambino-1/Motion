"use client";

import { cx } from "./cx";
import type { Locale } from "@/i18n/config";

export type { Locale };

/** One-tap language switch. Labels are always shown in their own language. */
export function LanguageSwitch({ locale, onChange }: { locale: Locale; onChange: (l: Locale) => void }) {
  const next: Locale = locale === "en" ? "ar" : "en";
  return (
    <button
      type="button"
      onClick={() => onChange(next)}
      aria-label={next === "ar" ? "التبديل إلى العربية" : "Switch to English"}
      className={cx(
        "glass inline-flex min-h-11 items-center gap-1 rounded-full p-1 text-sm font-bold",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink",
      )}
    >
      <span lang="en" className={cx("rounded-full px-3 py-1.5", locale === "en" && "bg-ink text-white")}>
        EN
      </span>
      <span lang="ar" className={cx("rounded-full px-3 py-1", locale === "ar" && "bg-ink text-white")}>
        عربي
      </span>
    </button>
  );
}
