"use client";

import { useState } from "react";
import { Button, TextField } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";

/** Second step of email sign-in: enter the 6-digit code. Keeps the user in this browser. */
export function CodeStep({
  email,
  onVerified,
  onResend,
  onChangeEmail,
}: {
  email: string;
  onVerified: () => void;
  onResend: () => Promise<void>;
  onChangeEmail: () => void;
}) {
  const { m } = useI18n();
  const { verify } = useSession();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string>();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (code.length !== 6) return setError(m.signup.codeWrong);
    setBusy(true);
    const ok = await verify(email, code);
    setBusy(false);
    if (ok) onVerified();
    else setError(m.signup.codeWrong);
  }

  return (
    <form onSubmit={submit} className="teo-enter flex flex-1 flex-col pt-8" noValidate>
      <h1 className="t-h1 mb-3">{m.signup.codeTitle}</h1>
      <p className="t-body mb-8 text-ink/80">{m.signup.codeBody(email)}</p>
      <TextField
        label={m.signup.codeLabel}
        inputMode="numeric"
        autoComplete="one-time-code"
        dir="ltr"
        maxLength={6}
        value={code}
        onChange={(e) => {
          setError(undefined);
          setCode(e.target.value.replace(/\D/g, "").slice(0, 6));
        }}
        error={error}
        autoFocus
        className="[&_input]:text-center [&_input]:text-2xl [&_input]:font-bold [&_input]:tracking-[0.5em]"
      />
      <div className="mt-auto flex flex-col items-center gap-3 pt-8 pb-6">
        <Button type="submit" disabled={busy || code.length !== 6}>
          {busy ? m.common.loading : m.signup.cta}
        </Button>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          <Button variant="ghost" fullWidth={false} className="min-h-11 px-2 text-base" onClick={onResend}>
            {m.signup.resend}
          </Button>
          <Button variant="ghost" fullWidth={false} className="min-h-11 px-2 text-base" onClick={onChangeEmail}>
            {m.signup.changeEmail}
          </Button>
        </div>
      </div>
    </form>
  );
}
