"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Button, GlassCard } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

type State =
  | { kind: "loading" }
  | { kind: "preview" }
  | { kind: "invalid" }
  | { kind: "ready"; firstName: string; share: boolean; saved: boolean };

/** Reached from the link in our email (?t=<manage_token>). Lets people withdraw sharing consent. */
function PreferencesInner() {
  const { m } = useI18n();
  const token = useSearchParams().get("t") ?? "";
  const [state, setState] = useState<State>({ kind: "loading" });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(`/api/preferences?t=${encodeURIComponent(token)}`)
      .then(async (r) => {
        const body = await r.json();
        if (body.preview) setState({ kind: "preview" });
        else if (!r.ok) setState({ kind: "invalid" });
        else setState({ kind: "ready", firstName: body.firstName, share: body.share, saved: false });
      })
      .catch(() => setState({ kind: "invalid" }));
  }, [token]);

  async function toggle() {
    if (state.kind !== "ready") return;
    setBusy(true);
    const r = await fetch("/api/preferences", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ t: token, share: !state.share }),
    }).catch(() => null);
    setBusy(false);
    if (r?.ok) setState({ ...state, share: !state.share, saved: true });
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-5 pt-8 pb-4">
        <h1 className="t-h1">{m.preferences.title}</h1>
        {state.kind === "loading" && <p className="t-body text-grey">{m.common.loading}</p>}
        {state.kind === "preview" && <p className="t-body">{m.preferences.preview}</p>}
        {state.kind === "invalid" && <p className="t-body">{m.preferences.invalid}</p>}
        {state.kind === "ready" && (
          <GlassCard className="bg-soft!">
            <p className="t-h3 mb-2">{m.preferences.hello(state.firstName)}</p>
            <p className="t-body mb-4 font-semibold">{state.share ? m.preferences.on : m.preferences.off}</p>
            <Button variant="secondary" disabled={busy} onClick={toggle}>
              {state.share ? m.preferences.turnOff : m.preferences.turnOn}
            </Button>
            {state.saved && (
              <p className="t-small mt-3 font-semibold" role="status">
                {m.preferences.saved}
              </p>
            )}
          </GlassCard>
        )}
      </div>
    </AppShell>
  );
}

export default function PreferencesPage() {
  return (
    <Suspense fallback={null}>
      <PreferencesInner />
    </Suspense>
  );
}
