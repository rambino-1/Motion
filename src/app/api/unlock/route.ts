import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/supabase/server";
import { CONSENT_COPY_VERSION } from "@/lib/supabase/env";
import { PRODUCT } from "@/config/product";
import { score, toScoreInput } from "@/lib/scoring";
import { isLocale } from "@/i18n/config";
import { DEPENDENTS, HOUSING_CHIPS, WORK_STATUS, SEND_SAVE, SPEND, type Answers } from "@/lib/quiz/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validate and normalise answers from the browser. Never trust client-computed tiers. */
function parseAnswers(a: unknown): Answers | null {
  if (!a || typeof a !== "object") return null;
  const x = a as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 10_000_000 ? Math.round(v) : null);
  const oneOf = <T extends string>(v: unknown, list: readonly T[]) => (list.includes(v as T) ? (v as T) : null);
  const chips = Array.isArray(x.housingChips) ? x.housingChips.filter((c) => HOUSING_CHIPS.includes(c)) : [];
  const workStatus = oneOf(x.workStatus, WORK_STATUS);
  const answers: Answers = {
    workStatus,
    pay: workStatus === "not_working" ? null : num(x.pay),
    housingCost: num(x.housingCost),
    housingChips: [...new Set(chips)],
    dependents: oneOf(x.dependents, DEPENDENTS),
    sendSave: oneOf(x.sendSave, SEND_SAVE),
    biggestSpend: oneOf(x.biggestSpend, SPEND),
    homeCountry: typeof x.homeCountry === "string" && /^[A-Z]{2}$/.test(x.homeCountry) ? x.homeCountry : null,
  };
  return toScoreInput(answers) ? answers : null;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const firstName = typeof body.firstName === "string" ? body.firstName.trim().slice(0, 80) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  const locale = isLocale(body.locale) ? body.locale : "en";
  const share = body.share === true;
  const answers = parseAnswers(body.answers);

  if (!firstName || !EMAIL_RE.test(email)) return NextResponse.json({ error: "invalid_contact" }, { status: 400 });
  if (body.consentResult !== true) return NextResponse.json({ error: "consent_required" }, { status: 400 });
  if (!answers) return NextResponse.json({ error: "invalid_answers" }, { status: 400 });

  const result = score(toScoreInput(answers)!);
  const home = body.home as { code?: unknown; amount?: unknown; source?: unknown } | null | undefined;

  const db = getAdmin();
  if (!db) return NextResponse.json({ ok: true, saved: false, token: null, tier: result.tier }); // preview mode

  const now = new Date().toISOString();
  const { data: lead, error: leadErr } = await db
    .from("leads")
    .insert({ first_name: firstName, email, locale, product: PRODUCT })
    .select("id, manage_token")
    .single();
  if (leadErr || !lead) return NextResponse.json({ error: "save_failed" }, { status: 500 });

  const [c, r] = await Promise.all([
    db.from("consents").insert([
      { lead_id: lead.id, product: PRODUCT, type: "result", granted: true, granted_at: now, copy_version: CONSENT_COPY_VERSION },
      { lead_id: lead.id, product: PRODUCT, type: "share", granted: share, granted_at: share ? now : null, copy_version: CONSENT_COPY_VERSION },
    ]),
    db.from("quiz_results").insert({
      lead_id: lead.id,
      product: PRODUCT,
      work_status: answers.workStatus,
      answers,
      tier: result.tier,
      money_left: result.moneyLeft,
      housing_share: result.housingShare,
      home_currency_amount: typeof home?.amount === "number" ? Math.round(home.amount) : null,
      home_currency_code: typeof home?.code === "string" && /^[A-Z]{3}$/.test(home.code) ? home.code : null,
      fx_source: typeof home?.source === "string" ? home.source.slice(0, 80) : null,
      locale,
    }),
  ]);
  if (c.error || r.error) return NextResponse.json({ error: "save_failed" }, { status: 500 });

  // TODO: send the result + interview-guide email with a link to /preferences?t=<token>
  // (email provider not chosen yet).
  return NextResponse.json({ ok: true, saved: true, token: lead.manage_token, tier: result.tier });
}
