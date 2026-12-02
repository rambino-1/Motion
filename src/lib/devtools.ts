import { isSupabaseConfigured } from "@/lib/supabase/env";

/** Fixture harness (/dev, ?fixture=) is available in development and in preview mode only. */
export const DEV_TOOLS =
  process.env.NODE_ENV !== "production" || !isSupabaseConfigured || process.env.NEXT_PUBLIC_DEV_TOOLS === "1";
