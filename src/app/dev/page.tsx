"use client";

import Link from "next/link";
import { AppShell } from "@/components/app/AppShell";
import { TIER_ACCENTS, TIER_IDS } from "@/design/tokens";
import { useI18n } from "@/i18n/I18nProvider";
import { DEV_TOOLS } from "@/lib/devtools";
import { FIXTURES, score, toScoreInput } from "@/lib/scoring";

/** Dev-only harness: open any tier's result screen from a fixture. */
export default function DevPage() {
  const { m } = useI18n();
  if (!DEV_TOOLS) return <AppShell>{null}</AppShell>;
  return (
    <AppShell>
      <h1 className="t-h1 pt-8 mb-2">Fixtures</h1>
      <p className="t-small mb-6 text-grey" dir="ltr" lang="en">
        Dev / preview only. Scorer thresholds are PLACEHOLDER (src/lib/scoring/config.ts).
      </p>
      <ul className="flex flex-col gap-3 pb-6">
        {TIER_IDS.map((id) => {
          const r = score(toScoreInput(FIXTURES[id])!);
          return (
            <li key={id}>
              <Link
                href={`/result?fixture=${id}`}
                className="flex min-h-16 items-center justify-between rounded-[18px] px-5 font-bold"
                style={{ background: TIER_ACCENTS[id].hex, color: TIER_ACCENTS[id].on }}
              >
                <span>{m.tiers[id].name}</span>
                <span className="font-mono text-xs opacity-80" dir="ltr">
                  {r.reason}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </AppShell>
  );
}
