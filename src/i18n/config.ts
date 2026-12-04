/**
 * Locale registry. Adding Hindi, Urdu or Tagalog later = add an entry here and a
 * messages file in ./messages. Nothing else hard-codes "en" / "ar".
 */
export const LOCALES = {
  en: { dir: "ltr", label: "EN", name: "English" },
  ar: { dir: "rtl", label: "عربي", name: "العربية" },
} as const;

export type Locale = keyof typeof LOCALES;
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "myvibe_locale";

export function isLocale(v: unknown): v is Locale {
  return typeof v === "string" && v in LOCALES;
}

export function dirOf(l: Locale) {
  return LOCALES[l].dir;
}
