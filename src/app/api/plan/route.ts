import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/supabase/server";
import { CONSENT_COPY_VERSION } from "@/lib/supabase/env";
import { isLocale } from "@/i18n/config";
import { countryByCode } from "@/lib/quiz/countries";
import { DEPENDENTS, HOUSING_CHIPS, SEND_SAVE, isComplete, type Answers } from "@/lib/quiz/types";
import { isArchetype } from "@/lib/vibe/archetypes";
import { resolveVibe } from "@/lib/vibe/resolve";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9 ()-]{6,18}$/;

/** Validate and normalise answers from the browser. */
function parseAnswers(a: unknown): Answers | null {
  if (!a || typeof a !== "object") return null;
  const x = a as Record<string, unknown>;
  const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 10_000_000 ? Math.round(v) : null);
  const oneOf = <T extends string>(v: unknown, list: readonly T[]) => (list.includes(v as T) ? (v as T) : null);
  const chips = Array.isArray(x.housingChips) ? x.housingChips.filter((c) => HOUSING_CHIPS.includes(c)) : [];
  const answers: Answers = {
    pay: num(x.pay),
    housingCost: num(x.housingCost),
    housingChips: [...new Set(chips)],
    dependents: oneOf(x.dependents, DEPENDENTS),
    sendSave: oneOf(x.sendSave, SEND_SAVE),
    friday: isArchetype(x.friday) ? x.friday : null,
    bonus: isArchetype(x.bonus) ? x.bonus : null,
    homeCountry: typeof x.homeCountry === "string" && countryByCode(x.homeCountry) ? x.homeCountry : null,
  };
  return isComplete(answers) ? answers : null;
}

/** POST /api/plan — the optional "send me my plan" opt-in. The only write in the app. */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_json" }, { status: 400 });
  }

  const channel = body.channel === "whatsapp" ? "whatsapp" : body.channel === "email" ? "email" : null;
  const contactRaw = typeof body.contact === "string" ? body.contact.trim() : "";
  const contact = channel === "email" ? contactRaw.toLowerCase().slice(0, 254) : contactRaw.replace(/[\s()-]/g, "").slice(0, 20);
  const firstName = typeof body.firstName === "string" && body.firstName.trim() ? body.firstName.trim().slice(0, 40) : null;
  const locale = isLocale(body.locale) ? body.locale : "en";
  const answers = parseAnswers(body.answers);

  if (!channel || !(channel === "email" ? EMAIL_RE.test(contact) : PHONE_RE.test(contact)))
    return NextResponse.json({ error: "invalid_contact" }, { status: 400 });
  if (body.consent !== true) return NextResponse.json({ error: "consent_required" }, { status: 400 });
  if (!answers) return NextResponse.json({ error: "invalid_answers" }, { status: 400 });

  // Never trust a client-sent vibe: recompute it from Q1/Q2.
  const vibe = resolveVibe(answers)!;

  const db = getAdmin();
  // No database yet: don't pretend the plan was saved. The form explains that softly.
  if (!db) return NextResponse.json({ ok: false, saved: false, reason: "unavailable", vibe });

  const { data, error } = await db
    .from("myvibe_plans")
    .insert({
      channel,
      contact,
      first_name: firstName,
      locale,
      vibe,
      answers,
      consent_plan: true,
      consent_copy_version: CONSENT_COPY_VERSION,
    })
    .select("manage_token")
    .single();
  if (error || !data) return NextResponse.json({ error: "save_failed" }, { status: 500 });

  // TODO: send the plan by email / WhatsApp with a link to /preferences?t=<token>
  // (provider not chosen yet).
  return NextResponse.json({ ok: true, saved: true, token: data.manage_token, vibe });
}
