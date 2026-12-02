"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AppShell } from "@/components/app/AppShell";
import { TierTeaser } from "@/components/app/TierTeaser";
import { Backdrop, Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/lib/session";
import { track } from "@/lib/analytics";

export function Landing() {
  const { m } = useI18n();
  const { user } = useSession();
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
              <Button onClick={() => router.push(user ? "/quiz" : "/signup")}>{m.landing.cta}</Button>
              {!user && (
                <p className="t-small text-grey">
                  {m.landing.haveAccount}{" "}
                  <Link href="/signin" className="font-semibold text-ink underline underline-offset-4">
                    {m.landing.signIn}
                  </Link>
                </p>
              )}
            </div>
          </section>
        </AppShell>
      </div>
    </div>
  );
}
