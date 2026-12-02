"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { LOCALES, LOCALE_COOKIE, type Locale, dirOf } from "./config";
import { en, type Messages } from "./messages/en";
import { ar } from "./messages/ar";

const MESSAGES: Record<Locale, Messages> = { en, ar };

type Ctx = {
  locale: Locale;
  dir: "ltr" | "rtl";
  m: Messages;
  setLocale: (l: Locale) => void;
};

const I18nContext = createContext<Ctx | null>(null);

/** Listeners (e.g. profile sync) can subscribe to locale changes. */
type Listener = (l: Locale) => void;
const listeners = new Set<Listener>();
export function onLocaleChange(fn: Listener) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    listeners.forEach((fn) => fn(l));
  }, []);

  // Keep <html lang dir> in sync instantly, without a reload (answers stay in memory).
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dirOf(locale);
  }, [locale]);

  const value = useMemo<Ctx>(() => ({ locale, dir: dirOf(locale), m: MESSAGES[locale], setLocale }), [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

export { LOCALES };
