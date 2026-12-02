"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/app/AppShell";
import { TierTeaser } from "@/components/app/TierTeaser";
import { Backdrop, Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { track } from "@/lib/analytics";

export function Landing() {
  const { m } = useI18n();
  const router = useRouter();

  useEffect(() => track("landing_view"), []);

  return (
    <div className="relative overflow-hidden">
      <Backdrop />
      <div className="relative">
        <AppShell>
          <section className="flex flex-1 flex-col pt-8">
            <h1 className="t-h1 mb-4 !text-[clamp(2.75rem,13vw,4rem)]">{m.landing.headline}</h1>
            <p className="t-body mb-8 text-ink/80">{m.landing.subline}</p>
            <TierTeaser />
            <div className="mt-auto flex flex-col items-center gap-4 pt-8 pb-2">
              <Button onClick={() => router.push("/quiz")}>{m.landing.cta}</Button>
            </div>
          </section>
        </AppShell>
      </div>
    </div>
  );
}
