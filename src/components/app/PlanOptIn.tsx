"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Button, Checkbox, TextField } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { isComplete, type Answers } from "@/lib/quiz/types";
import type { ArchetypeId } from "@/lib/vibe/archetypes";
import { track } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STATUS_KEY = "myvibe_plan_status";
const EMAIL_KEY = "myvibe_plan_email";
const STATUS_EVENT = "myvibe-plan-status";

type Done = { saved: boolean; token: string | null };
type Status = { kind: "idle" } | { kind: "busy" } | { kind: "done"; saved: boolean; token: string | null } | { kind: "error" };

function readDone(): Done | null {
  try {
    const raw = sessionStorage.getItem(STATUS_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Done;
    if (typeof p?.saved !== "boolean") return null;
    return { saved: p.saved, token: typeof p.token === "string" ? p.token : null };
  } catch {
    return null;
  }
}

function publishDone(done: Done) {
  try {
    sessionStorage.setItem(STATUS_KEY, JSON.stringify(done));
  } catch {}
  window.dispatchEvent(new CustomEvent<Done>(STATUS_EVENT, { detail: done }));
}

/**
 * Email opt-in for the plan. Not a gate: the result and the share stay on the page.
 * Consent is never pre-ticked. One field, one button. The same status is shared
 * across the result, the private check and compare so a person only sends it once.
 */
export function PlanOptIn({
  vibe,
  vibeName,
  answers,
  defaultName,
}: {
  vibe: ArchetypeId;
  vibeName: string;
  answers: Answers;
  defaultName: string | null;
}) {
  const { m, locale } = useI18n();
  const t = m.plan;
  const titleId = useId();
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  useEffect(() => {
    const done = readDone();
    if (done) setStatus({ kind: "done", ...done });
    try {
      const savedEmail = sessionStorage.getItem(EMAIL_KEY);
      if (savedEmail) setEmail(savedEmail);
    } catch {}
    function onStatus(e: Event) {
      const detail = (e as CustomEvent<Done>).detail;
      if (detail) setStatus({ kind: "done", ...detail });
    }
    window.addEventListener(STATUS_EVENT, onStatus);
    return () => window.removeEventListener(STATUS_EVENT, onStatus);
  }, []);

  const bare = vibeName.replace(/^The /, "");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = email.trim();
    if (!EMAIL_RE.test(value)) {
      setError(t.errorEmail);
      return;
    }
    setError(undefined);
    try {
      sessionStorage.setItem(EMAIL_KEY, value);
    } catch {}
    if (!isComplete(answers)) {
      setError(t.needQuiz);
      return;
    }
    setStatus({ kind: "busy" });
    try {
      const r = await fetch("/api/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          channel: "email",
          contact: value,
          firstName: defaultName,
          consent: true,
          locale,
          vibe,
          answers,
        }),
      });
      const body = (await r.json().catch(() => null)) as { saved?: boolean; token?: string | null; reason?: string } | null;
      if (!body || (!r.ok && body.reason !== "unavailable")) throw new Error();
      const done: Done = { saved: Boolean(body.saved && body.token), token: body.token ?? null };
      track("plan_optin", { channel: "email", vibe, saved: done.saved });
      publishDone(done);
      setStatus({ kind: "done", ...done });
    } catch {
      setStatus({ kind: "error" });
    }
  }

  if (status.kind === "done")
    return (
      <section className="rounded-[24px] bg-pink/10 p-4 ring-1 ring-pink/30" role="status" aria-labelledby={titleId}>
        <p id={titleId} className="t-h3">
          {status.saved ? t.done : t.doneUnavailable}
        </p>
        {status.token && (
          <Link href={`/preferences?t=${status.token}`} className="t-small mt-2 inline-block text-grey underline underline-offset-4">
            {t.manage}
          </Link>
        )}
      </section>
    );

  return (
    <section aria-labelledby={titleId} className="rounded-[24px] bg-pink/10 p-4 ring-1 ring-pink/40">
      <h2 id={titleId} className="t-h3 mb-1 text-balance">
        {vibeName ? t.offerTitle(bare) : t.offerGeneric}
      </h2>
      <p className="t-small mb-3 text-ink/80">{t.offerPromise}</p>
      <form noValidate onSubmit={submit} className="flex flex-col gap-3">
        <TextField
          label={t.emailLabel}
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
        />
        <Checkbox checked={consent} onChange={setConsent}>
          {t.consent}
        </Checkbox>
        <Button type="submit" disabled={!consent || status.kind === "busy"}>
          {status.kind === "busy" ? m.common.loading : t.cta}
        </Button>
        {status.kind === "error" && (
          <p className="t-small font-semibold text-[#C4302B]" role="alert">
            {m.common.error}
          </p>
        )}
        <p className="t-small text-grey">{m.result.disclaimer}</p>
      </form>
    </section>
  );
}
