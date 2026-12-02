/**
 * Supabase is optional until a project is connected; without it the app runs in
 * preview mode (nothing is saved). All writes go through server routes using the
 * service-role key, so the browser never talks to the database directly.
 */
export const isSupabaseConfigured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);

/** Identifier of the consent wording shown on the email gate. Bump when the copy changes. */
export const CONSENT_COPY_VERSION = "2026-12-02.gate-v1";
