"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { CodeStep } from "@/components/app/CodeStep";
import { Button, TextField } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";

export default function SignInPage() {
  const { m } = useI18n();
  const { signIn } = useSession();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<React.ReactNode>();
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<"email" | "code">("email");

  async function send() {
    setBusy(true);
    const res = await signIn(email.trim());
    setBusy(false);
    if (res.ok) return setStep("code");
    setError(
      res.error === "no_user" ? (
        <>
          {m.signin.noUser}{" "}
          <Link href="/signup" className="underline underline-offset-4">
            {m.signin.createAccount}
          </Link>
        </>
      ) : (
        m.common.error
      ),
    );
  }

  return (
    <AppShell>
      {step === "code" ? (
        // Returning users land on their latest result if they have one; /result falls back to /quiz.
        <CodeStep email={email.trim()} onVerified={() => router.push("/result?latest=1")} onResend={send} onChangeEmail={() => setStep("email")} />
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex flex-1 flex-col pt-8"
          noValidate
        >
          <h1 className="t-h1 mb-3">{m.signin.title}</h1>
          <p className="t-body mb-8 text-ink/80">{m.signin.subline}</p>
          <TextField
            label={m.signup.email}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            value={email}
            onChange={(e) => {
              setError(undefined);
              setEmail(e.target.value);
            }}
          />
          {error && <p className="t-small mt-3 font-semibold text-[#C4302B]">{error}</p>}
          <div className="mt-auto flex flex-col items-center gap-3 pt-8 pb-2">
            <Button type="submit" disabled={busy || !email.includes("@")}>
              {busy ? m.common.loading : m.signin.cta}
            </Button>
            <p className="t-small text-grey">
              {m.signin.noAccount}{" "}
              <Link href="/signup" className="font-semibold text-ink underline underline-offset-4">
                {m.signin.createAccount}
              </Link>
            </p>
          </div>
        </form>
      )}
    </AppShell>
  );
}
