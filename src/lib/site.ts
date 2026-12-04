/**
 * Origin baked into every shared link (friend, compare, crew, WhatsApp, copy).
 * Defaults to the launch domain so a vercel.app host never travels in a message.
 */
export function siteOrigin(envValue: string | undefined = process.env.NEXT_PUBLIC_SITE_URL): string {
  const raw = (envValue ?? "").trim().replace(/\/+$/, "");
  return raw || "https://myvibe.ae";
}

export function absoluteUrl(path: string, envValue?: string): string {
  const origin = siteOrigin(envValue);
  return origin + (path.startsWith("/") ? path : `/${path}`);
}
