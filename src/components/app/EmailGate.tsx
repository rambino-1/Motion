"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LockedTierCard } from "@/components/app/TierCard";
import { Button, Checkbox, TextField } from "@/components/ui";
import type { TierId } from "@/design/tokens";
import { useI18n } from "@/i18n/I18nProvider";
import { track } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type GateInput = { firstName: string; email: string; share: boolean };

/**
 * Email gate between the reveal and the full result.
 * - Required consent is unticked; the button stays disabled until it's ticked.
 * - Sharing consent (recruiters + selected brands) is optional and NEVER pre-ticked.
 * - "Skip" always works, so nobody is trapped.
 */
export function EmailGate({
  tier,
  sub,
  onSubmit,
  onSkip,
}: {
  tier: TierId;
  /** Variant-specific promise line under the headline. */
  sub: string;
  onSubmit: (i: GateInput) => Promise<boolean>;
  onSkip: () => void;
}) {
  const { m } = useI18n();
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consentResult, setConsentResult] = useState(false);
  const [share, setShare] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => track("gate_view", { tier }), [tier]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!consentResult || busy) return;
    const next: Record<string, string> = {};
    if (!firstName.trim()) next.firstName = m.gate.errorName;
    if (!EMAIL_RE.test(email.trim())) next.email = m.gate.errorEmail;
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    track("gate_submit", { tier, share });
    if (share) track("share_optin", { tier });
    const ok = await onSubmit({ firstName: firstName.trim(), email: email.trim(), share });
    setBusy(false);
    if (!ok) setErrors({ form: m.common.error });
  }

  return (
    <form onSubmit={submit} noValidate className="teo-enter flex flex-1 flex-col pt-6 pb-4">
      <LockedTierCard tier={tier} className="mb-7" />
      <h1 className="t-h1 mb-3">{m.gate.headline}</h1>
      <p className="t-body mb-6 text-ink/80">{sub}</p>

      <div className="flex flex-col gap-4">
        <TextField
          label={m.gate.firstName}
          autoComplete="given-name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={errors.firstName}
        />
        <TextField
          label={m.gate.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Checkbox checked={consentResult} onChange={setConsentResult}>
          {m.gate.consentResult}
        </Checkbox>
        <Checkbox checked={share} onChange={setShare}>
          {m.gate.consentShare}
        </Checkbox>
        <p className="t-small text-grey">
          {m.gate.never}{" "}
          <Link href="/privacy" target="_blank" className="font-semibold text-ink underline underline-offset-4" onClick={() => track("privacy_view")}>
            {m.common.privacy}
          </Link>
        </p>
      </div>

      {errors.form && (
        <p className="t-small mt-3 font-semibold text-[#C4302B]" role="alert">
          {errors.form}
        </p>
      )}

      <div className="mt-6 flex flex-col items-center gap-2">
        <Button type="submit" disabled={!consentResult || busy}>
          {busy ? m.common.loading : m.gate.cta}
        </Button>
        <button
          type="button"
          onClick={() => {
            track("gate_skip", { tier });
            onSkip();
          }}
          className="min-h-11 rounded-full px-4 text-sm font-semibold text-grey underline-offset-4 hover:underline focus-visible:outline-3 focus-visible:outline-ink"
        >
          {m.gate.skip}
        </button>
      </div>
    </form>
  );
}
