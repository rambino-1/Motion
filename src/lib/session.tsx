"use client";

/**
 * Session + auth actions. Uses Supabase email OTP (6-digit code) when configured.
 * In preview mode (no Supabase env vars) a local, unsaved session is used so the
 * flow can be clicked through; nothing is persisted.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getSupabase } from "@/lib/supabase/client";
import { CONSENT_COPY_VERSION, isSupabaseConfigured } from "@/lib/supabase/env";
import { onLocaleChange } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/config";

export type SessionUser = { id: string; email: string; name: string };

type SignUpInput = { name: string; email: string; partners: boolean; locale: Locale };
type ActionResult = { ok: true; needsCode: boolean } | { ok: false; error: "no_user" | "rate_limited" | "invalid" | "unknown" };

type Ctx = {
  ready: boolean;
  preview: boolean;
  user: SessionUser | null;
  signUp: (i: SignUpInput) => Promise<ActionResult>;
  signIn: (email: string) => Promise<ActionResult>;
  verify: (email: string, code: string) => Promise<boolean>;
  signOut: () => Promise<void>;
};

const SessionContext = createContext<Ctx | null>(null);
const PREVIEW_KEY = "teo_preview_user";

function mapError(message: string | undefined): ActionResult {
  const m = (message ?? "").toLowerCase();
  if (m.includes("signups not allowed") || m.includes("not found")) return { ok: false, error: "no_user" };
  if (m.includes("rate") || m.includes("security purposes")) return { ok: false, error: "rate_limited" };
  if (m.includes("invalid")) return { ok: false, error: "invalid" };
  return { ok: false, error: "unknown" };
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const supabase = getSupabase();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supabase) {
      try {
        const raw = sessionStorage.getItem(PREVIEW_KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch {}
      setReady(true);
      return;
    }
    const toUser = (u: { id: string; email?: string; user_metadata?: Record<string, unknown> } | null | undefined) =>
      u ? { id: u.id, email: u.email ?? "", name: String(u.user_metadata?.full_name ?? "") } : null;
    supabase.auth.getUser().then(({ data }) => {
      setUser(toUser(data.user));
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setUser(toUser(s?.user)));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  // Remember language on the profile once the user exists (spec §5).
  useEffect(() => {
    if (!supabase || !user) return;
    return onLocaleChange((l) => {
      supabase.from("profiles").update({ preferred_language: l, updated_at: new Date().toISOString() }).eq("id", user.id).then(() => {});
    });
  }, [supabase, user]);

  const signUp = useCallback<Ctx["signUp"]>(
    async ({ name, email, partners, locale }) => {
      if (!supabase) {
        const u = { id: "preview", email, name };
        sessionStorage.setItem(PREVIEW_KEY, JSON.stringify(u));
        setUser(u);
        return { ok: true, needsCode: false };
      }
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
          data: {
            full_name: name,
            preferred_language: locale,
            consent_service: true,
            consent_partners: partners,
            consent_copy_version: CONSENT_COPY_VERSION,
          },
        },
      });
      return error ? mapError(error.message) : { ok: true, needsCode: true };
    },
    [supabase],
  );

  const signIn = useCallback<Ctx["signIn"]>(
    async (email) => {
      if (!supabase) return { ok: false, error: "no_user" };
      const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false } });
      return error ? mapError(error.message) : { ok: true, needsCode: true };
    },
    [supabase],
  );

  const verify = useCallback<Ctx["verify"]>(
    async (email, code) => {
      if (!supabase) return false;
      const { error } = await supabase.auth.verifyOtp({ email, token: code, type: "email" });
      return !error;
    },
    [supabase],
  );

  const signOut = useCallback(async () => {
    if (supabase) await supabase.auth.signOut();
    else sessionStorage.removeItem(PREVIEW_KEY);
    setUser(null);
  }, [supabase]);

  const value = useMemo<Ctx>(
    () => ({ ready, preview: !isSupabaseConfigured, user, signUp, signIn, verify, signOut }),
    [ready, user, signUp, signIn, verify, signOut],
  );
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession must be used inside SessionProvider");
  return ctx;
}
