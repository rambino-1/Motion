"use client";

import { useEffect } from "react";
import { AppShell } from "@/components/app/AppShell";
import { useI18n } from "@/i18n/I18nProvider";
import { track } from "@/lib/analytics";

export default function PrivacyPage() {
  const { m } = useI18n();
  useEffect(() => track("privacy_view"), []);
  return (
    <AppShell>
      <article className="pt-8 pb-4">
        <h1 className="t-h1 mb-4">{m.privacy.title}</h1>
        {/* Draft stays until a UAE lawyer reviews this notice. Removing the label is blocked on that review. */}
        <p className="t-small mb-8 rounded-[14px] border-2 border-dashed border-pink/60 bg-pink/5 p-3 font-semibold">{m.privacy.draft}</p>
        {m.privacy.sections.map((s) => (
          <section key={s.h} className="mb-6">
            <h2 className="t-h3 mb-1.5">{s.h}</h2>
            <p className="t-body text-ink/85">{s.p}</p>
          </section>
        ))}
      </article>
    </AppShell>
  );
}
