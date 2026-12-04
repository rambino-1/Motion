import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/supabase/server";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function findPlan(token: unknown) {
  const db = getAdmin();
  if (!db) return { db: null, plan: null, preview: true } as const;
  if (typeof token !== "string" || !UUID_RE.test(token)) return { db, plan: null, preview: false } as const;
  const { data } = await db.from("myvibe_plans").select("id, first_name, channel").eq("manage_token", token).maybeSingle();
  return { db, plan: data, preview: false } as const;
}

/** GET /api/preferences?t=<manage_token> → what we hold for this plan. */
export async function GET(req: Request) {
  const { plan, preview } = await findPlan(new URL(req.url).searchParams.get("t"));
  if (preview) return NextResponse.json({ preview: true });
  if (!plan) return NextResponse.json({ error: "invalid" }, { status: 404 });
  return NextResponse.json({ firstName: plan.first_name, channel: plan.channel });
}

/** POST { t } → withdraw consent: delete the plan, contact and answers. */
export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {}
  const { db, plan, preview } = await findPlan(body.t);
  if (preview) return NextResponse.json({ preview: true }, { status: 503 });
  if (!db || !plan) return NextResponse.json({ error: "invalid" }, { status: 404 });
  const { error } = await db.from("myvibe_plans").delete().eq("id", plan.id);
  if (error) return NextResponse.json({ error: "save_failed" }, { status: 500 });
  return NextResponse.json({ ok: true, deleted: true });
}
