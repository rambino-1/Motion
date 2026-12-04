"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Checkbox, TextField } from "@/components/ui";
import { cx } from "@/components/ui/cx";
import { useI18n } from "@/i18n/I18nProvider";
import type { Answers } from "@/lib/quiz/types";
import type { ArchetypeId } from "@/lib/vibe/archetypes";
import { track } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9][0-9 ()-]{6,18}$/;

type Status = { kind: "idle" } | { kind: "busy" } | { kind: "done"; saved: boolean; token: string | null } | { kind: "error" };

/**
 * Optional "send me my plan". The only place anything is saved. Consent box is never
 * pre-ticked; the button stays disabled until it is ticked.
 */
export function PlanOptIn({ vibe, answers, defaultName }: { vibe: ArchetypeId; answers: Answers; defaultName: string | null }) {
  const { m, locale } = useI18n();
  const t = m.plan;
  const [channel, setChannel] = useState<"email" | "whatsapp">("email");
  const [firstName, setFirstName] = useState(defaultName ?? "");
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const value = contact.trim();
    if (channel === "email" ? !EMAIL_RE.test(value) : !PHONE_RE.test(value)) {
      setError(channel === "email" ? t.errorEmail : t.errorPhone);
      return;
    }
    setError(undefined);
    setStatus({ kind: "busy" });
    try {
      const r = await fetch("/api/plan", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ channel, contact: value, firstName: firstName.trim() || null, consent: true, locale, vibe, answers }),
      });
      const body = (await r.json().catch(() => null)) as { saved?: boolean; token?: string | null; reason?: string } | null;
      if (!body || (!r.ok && body.reason !== "unavailable")) throw new Error();
      if (body.saved && body.token) {
        track("plan_optin", { channel, vibe });
        setStatus({ kind: "done", saved: true, token: body.token });
        return;
      }
      // Database isn't connected, or the save didn't land. Honest, and not a crash.
      setStatus({ kind: "done", saved: false, token: null });
    } catch {
      setStatus({ kind: "error" });
    }
  }

  if (status.kind === "done")
    return (
      <section className="rounded-[24px] border border-ink/10 bg-white p-5" role="status">
        <p className="t-h3">{status.saved ? t.done : t.doneUnavailable}</p>
        {status.token && (
          <Link href={`/preferences?t=${status.token}`} className="t-small mt-2 inline-block text-grey underline underline-offset-4">
            {t.manage}
          </Link>
        )}
      </section>
    );

  return (
    <section aria-labelledby="plan-title" className="rounded-[24px] border border-ink/10 bg-white p-5">
      <h2 id="plan-title" className="t-h2 mb-1">
        {t.title}
      </h2>
      <p className="t-small mb-4 text-grey">{t.sub}</p>
      <form noValidate onSubmit={submit} className="flex flex-col gap-4">
        <div role="radiogroup" aria-label={t.title} className="grid grid-cols-2 gap-2 rounded-full bg-soft p-1">
          {(["email", "whatsapp"] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={channel === c}
              onClick={() => {
                setChannel(c);
                setContact("");
                setError(undefined);
              }}
              className={cx(
                "min-h-11 rounded-full text-base font-bold focus-visible:outline-3 focus-visible:outline-ink",
                channel === c ? "bg-white shadow-sm" : "text-grey",
              )}
            >
              {t[c]}
            </button>
          ))}
        </div>
        <TextField label={t.firstName} value={firstName} onChange={(e) => setFirstName(e.target.value)} autoComplete="given-name" maxLength={40} />
        {channel === "email" ? (
          <TextField
            label={t.emailLabel}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            error={error}
          />
        ) : (
          <TextField
            label={t.phoneLabel}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            hint={t.phoneHint}
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            error={error}
          />
        )}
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
        <p className="t-small text-grey">{t.privacyLine}</p>
        <p className="t-small text-grey">{m.result.disclaimer}</p>
      </form>
    </section>
  );
}
