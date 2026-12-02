"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { CodeStep } from "@/components/app/CodeStep";
import { Button, Checkbox, TextField } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";
import { track } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function SignUpPage() {
  const { m, locale } = useI18n();
  const { signUp, user, ready } = useSession();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(false);
  const [partners, setPartners] = useState(false); // unticked by default (PDPL)
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState<"form" | "code">("form");

  useEffect(() => track("signup_start"), []);
  useEffect(() => {
    if (ready && user && step === "form") router.replace("/quiz");
  }, [ready, user, step, router]);

  async function send() {
    setBusy(true);
    const res = await signUp({ name: name.trim(), email: email.trim(), partners, locale });
    setBusy(false);
    if (!res.ok) return setErrors({ form: res.error === "rate_limited" ? m.common.error : m.common.error });
    if (res.needsCode) setStep("code");
    else done();
  }

  function done() {
    track("signup_complete", { partners_consent: partners });
    router.push("/quiz");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = m.signup.errorName;
    if (!EMAIL_RE.test(email.trim())) next.email = m.signup.errorEmail;
    if (!service) next.service = m.signup.errorConsent;
    setErrors(next);
    if (Object.keys(next).length === 0) await send();
  }

  return (
    <AppShell>
      {step === "code" ? (
        <CodeStep email={email.trim()} onVerified={done} onResend={send} onChangeEmail={() => setStep("form")} />
      ) : (
        <form onSubmit={submit} className="flex flex-1 flex-col pt-8" noValidate>
          <h1 className="t-h1 mb-3">{m.signup.title}</h1>
          <p className="t-body mb-8 text-ink/80">{m.signup.subline}</p>
          <div className="flex flex-col gap-5">
            <TextField label={m.signup.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
            <TextField
              label={m.signup.email}
              type="email"
              inputMode="email"
              autoComplete="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <Checkbox checked={service} onChange={setService} error={errors.service}>
              {m.signup.consentService}
            </Checkbox>
            <Checkbox checked={partners} onChange={setPartners}>
              {m.signup.consentPartners}
            </Checkbox>
          </div>
          {errors.form && <p className="t-small mt-4 font-semibold text-[#C4302B]">{errors.form}</p>}
          <div className="mt-auto flex flex-col items-center gap-3 pt-8 pb-2">
            <Button type="submit" disabled={busy}>
              {busy ? m.common.loading : m.signup.cta}
            </Button>
            <p className="t-small text-grey">
              {m.landing.haveAccount}{" "}
              <Link href="/signin" className="font-semibold text-ink underline underline-offset-4">
                {m.landing.signIn}
              </Link>
            </p>
          </div>
        </form>
      )}
    </AppShell>
  );
}
