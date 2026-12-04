"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";

type State =
  | { kind: "loading" }
  | { kind: "preview" }
  | { kind: "invalid" }
  | { kind: "ready"; firstName: string | null; channel: "email" | "whatsapp" }
  | { kind: "deleted" };

/** Reached from the link in every plan message (?t=<manage_token>). Withdraw = delete. */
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
        else setState({ kind: "ready", firstName: body.firstName, channel: body.channel });
      })
      .catch(() => setState({ kind: "invalid" }));
  }, [token]);

  async function remove() {
    setBusy(true);
    const r = await fetch("/api/preferences", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ t: token }),
    }).catch(() => null);
    setBusy(false);
    if (r?.ok) setState({ kind: "deleted" });
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-5 pt-8 pb-4">
        <h1 className="t-h1">{m.preferences.title}</h1>
        {state.kind === "loading" && <p className="t-body text-grey">{m.common.loading}</p>}
        {state.kind === "preview" && <p className="t-body">{m.preferences.preview}</p>}
        {state.kind === "invalid" && <p className="t-body">{m.preferences.invalid}</p>}
        {state.kind === "deleted" && (
          <p className="t-body font-semibold" role="status">
            {m.preferences.deleted}
          </p>
        )}
        {state.kind === "ready" && (
          <>
            <p className="t-body">
              {m.preferences.hello(state.firstName)} {m.preferences.saved(m.plan[state.channel])}
            </p>
            <Button variant="secondary" disabled={busy} onClick={remove}>
              {m.preferences.delete}
            </Button>
          </>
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
