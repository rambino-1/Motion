/**
 * Which TEO variant this build is. Both variants share one Supabase project;
 * every saved row is tagged with this value.
 *   'life' — "Where do you really stand in Dubai?" (this repo)
 *   'paid' — "Am I underpaid for my role?" (teo-paid)
 */
export const PRODUCT = "life" as const;
export type Product = "life" | "paid";
