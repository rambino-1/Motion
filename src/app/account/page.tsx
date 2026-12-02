"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/app/AppShell";
import { Button, GlassCard } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";
import { getSupabase } from "@/lib/supabase/client";
import { CONSENT_COPY_VERSION } from "@/lib/supabase/env";

export default function AccountPage() {
  const { m } = useI18n();
  const { user, ready, signOut, preview } = useSession();
  const router = useRouter();
  const supabase = getSupabase();
  const [partners, setPartners] = useState<boolean | null>(null);
  const [deleted, setDeleted] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/signin");
  }, [ready, user, router]);

  useEffect(() => {
    if (!user) return;
    if (!supabase) return setPartners(false);
    supabase
      .from("consents")
      .select("granted, withdrawn_at")
      .eq("user_id", user.id)
      .eq("type", "partners")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => setPartners(Boolean(data?.granted && !data?.withdrawn_at)));
  }, [supabase, user]);

  // Append-only consent history: every change is a new row.
  async function setPartnerConsent(grant: boolean) {
    if (!user) return;
    setBusy(true);
    const now = new Date().toISOString();
    if (supabase) {
      const { error } = await supabase.from("consents").insert({
        user_id: user.id,
        type: "partners",
        granted: grant,
        granted_at: grant ? now : null,
        withdrawn_at: grant ? null : now,
        copy_version: CONSENT_COPY_VERSION,
      });
      if (!error) setPartners(grant);
    } else setPartners(grant);
    setBusy(false);
  }

  async function requestDeletion() {
    if (!user) return;
    setBusy(true);
    if (supabase) {
      const { error } = await supabase.from("deletion_requests").insert({ user_id: user.id });
      if (!error) setDeleted(true);
    } else setDeleted(true);
    setBusy(false);
  }

  if (!user) return <AppShell>{null}</AppShell>;

  return (
    <AppShell>
      <div className="flex flex-col gap-5 pt-8 pb-4">
        <h1 className="t-h1">{m.account.title}</h1>
        <GlassCard className="bg-soft!">
          <p className="t-h3">{user.name || user.email}</p>
          <p className="t-small text-grey" dir="ltr">
            {user.email}
          </p>
        </GlassCard>

        <GlassCard className="bg-soft!">
          <p className="t-body mb-4 font-semibold">{partners ? m.account.partnersOn : m.account.partnersOff}</p>
          <Button variant="secondary" disabled={busy || partners === null} onClick={() => setPartnerConsent(!partners)}>
            {partners ? m.account.withdraw : m.account.grant}
          </Button>
        </GlassCard>

        <GlassCard className="bg-soft!">
          <p className="t-h3 mb-1">{m.account.deleteTitle}</p>
          <p className="t-small mb-4 text-ink/75">{m.account.deleteBody}</p>
          {deleted ? (
            <p className="t-small font-semibold" role="status">
              {m.account.deleteDone}
            </p>
          ) : (
            <Button variant="secondary" disabled={busy} onClick={requestDeletion}>
              {m.account.deleteCta}
            </Button>
          )}
        </GlassCard>

        <Button
          variant="ghost"
          onClick={async () => {
            await signOut();
            router.push("/");
          }}
        >
          {m.common.signOut}
        </Button>
        {preview && <p className="t-small text-center text-grey">{m.common.previewMode}</p>}
      </div>
    </AppShell>
  );
}
