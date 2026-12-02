/** Supabase is optional until a project is connected; without it the app runs in preview mode. */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** Identifier of the consent wording shown at sign-up. Bump when the copy changes. */
export const CONSENT_COPY_VERSION = "2026-12-02.v1";
