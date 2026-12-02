import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/supabase/server";
import { CONSENT_COPY_VERSION } from "@/lib/supabase/env";
import { PRODUCT } from "@/config/product";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function findLead(token: unknown) {
  const db = getAdmin();
  if (!db) return { db: null, lead: null, preview: true } as const;
  if (typeof token !== "string" || !UUID_RE.test(token)) return { db, lead: null, preview: false } as const;
  const { data } = await db.from("leads").select("id, first_name").eq("manage_token", token).maybeSingle();
  return { db, lead: data, preview: false } as const;
}

async function shareOn(db: NonNullable<ReturnType<typeof getAdmin>>, leadId: string) {
  const { data } = await db
    .from("consents")
    .select("granted, withdrawn_at")
    .eq("lead_id", leadId)
    .eq("type", "share")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return Boolean(data?.granted && !data?.withdrawn_at);
}

/** GET /api/preferences?t=<manage_token> → current sharing consent (recruiters + selected brands). */
export async function GET(req: Request) {
  const { db, lead, preview } = await findLead(new URL(req.url).searchParams.get("t"));
  if (preview) return NextResponse.json({ preview: true });
  if (!db || !lead) return NextResponse.json({ error: "invalid_link" }, { status: 404 });
  return NextResponse.json({ firstName: lead.first_name, share: await shareOn(db, lead.id) });
}

/** POST { t, share } → appends a new consent row (history is never edited). */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const { db, lead, preview } = await findLead(body.t);
  if (preview) return NextResponse.json({ preview: true });
  if (!db || !lead) return NextResponse.json({ error: "invalid_link" }, { status: 404 });
  const grant = body.share === true;
  const now = new Date().toISOString();
  const { error } = await db.from("consents").insert({
    lead_id: lead.id,
    product: PRODUCT,
    type: "share",
    granted: grant,
    granted_at: grant ? now : null,
    withdrawn_at: grant ? null : now,
    copy_version: CONSENT_COPY_VERSION,
  });
  if (error) return NextResponse.json({ error: "save_failed" }, { status: 500 });
  return NextResponse.json({ share: grant });
}
