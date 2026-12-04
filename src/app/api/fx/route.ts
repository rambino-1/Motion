import { NextResponse } from "next/server";

/**
 * Indicative AED → home-currency rate for the private panel. Only the currency code
 * arrives here; the user's pay never leaves the phone.
 * Provider: open.er-api.com (free, no key). UNCONFIRMED — confirm the FX provider and
 * its terms before launch. Cached for 12h.
 */
const PROVIDER = "open.er-api.com";

export async function GET(req: Request) {
  const to = new URL(req.url).searchParams.get("to")?.toUpperCase() ?? "";
  if (!/^[A-Z]{3}$/.test(to)) return NextResponse.json({ error: "bad_currency" }, { status: 400 });
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/AED", { next: { revalidate: 43200 } });
    const data = (await res.json()) as { result?: string; rates?: Record<string, number>; time_last_update_unix?: number };
    const rate = data.rates?.[to];
    if (data.result !== "success" || !rate) return NextResponse.json({ error: "unavailable" }, { status: 503 });
    const date = new Date((data.time_last_update_unix ?? Date.now() / 1000) * 1000).toISOString().slice(0, 10);
    return NextResponse.json({ rate, currency: to, provider: PROVIDER, date }, { headers: { "cache-control": "public, max-age=3600" } });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
