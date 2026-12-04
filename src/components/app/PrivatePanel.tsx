"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DirhamAmount, formatAmount } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { countryByCode } from "@/lib/quiz/countries";
import type { Answers } from "@/lib/quiz/types";
import { realityCheck } from "@/lib/vibe/money";
import { formatDate } from "./WaysIn";

type Fx = { rate: number; currency: string; provider: string; date: string } | "error" | null;

/**
 * "Just for you": the private reality check. Lives only on this screen; never on a
 * card, link, compare or crew screen (CLAUDE.md rule 5).
 */
export function PrivatePanel({ answers }: { answers: Answers }) {
  const { m, locale } = useI18n();
  const t = m.result.private;
  const r = realityCheck(answers);
  const country = countryByCode(answers.homeCountry);
  const [fx, setFx] = useState<Fx>(null);

  useEffect(() => {
    if (!country) return;
    // Only the currency code goes to our server, never the pay.
    fetch(`/api/fx?to=${country.currency}`)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then(setFx)
      .catch(() => setFx("error"));
  }, [country]);

  if (!r) return null;

  return (
    <section aria-labelledby="private-title" className="rounded-[24px] bg-soft p-4 ring-1 ring-ink/5">
      <div className="mb-3 flex items-center gap-2 px-1">
        <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-grey" aria-hidden="true">
          <rect x="3" y="7" width="10" height="7" rx="1.5" fill="currentColor" />
          <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <h2 id="private-title" className="t-h3">
          {t.title}
        </h2>
      </div>
      <p className="t-small mb-4 px-1 text-grey">{t.sub}</p>

      <div className="flex flex-col gap-3">
        <Tile label={t.moneyLeft} note={r.moneyLeft < 0 ? t.moneyLeftTight : t.moneyLeftNote}>
          <DirhamAmount value={r.moneyLeft} />
        </Tile>
        {r.housingShare !== null && (
          <Tile label={t.housingShare}>
            <span dir="ltr">{formatAmount(Math.round(r.housingShare))}%</span>
          </Tile>
        )}
        {country ? (
          <Tile
            label={t.home(country[locale])}
            note={fx && fx !== "error" ? t.homeNote(fx.provider, formatDate(fx.date, locale)) : fx === "error" ? t.homeUnavailable : undefined}
          >
            {fx && fx !== "error" ? (
              <span dir="ltr" className="tabular-nums">
                {fx.currency} {formatAmount(Math.round(r.pay * fx.rate))}
              </span>
            ) : (
              <span className="text-grey">{fx === "error" ? "—" : "…"}</span>
            )}
          </Tile>
        ) : (
          <Link
            href="/quiz?step=home"
            className="flex min-h-14 items-center justify-center rounded-[20px] border-2 border-dashed border-ink/15 px-4 font-semibold text-ink/80 hover:bg-white focus-visible:outline-3 focus-visible:outline-ink"
          >
            + {t.homeAdd}
          </Link>
        )}
      </div>
    </section>
  );
}

function Tile({ label, children, note }: { label: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="rounded-[20px] bg-white p-5 shadow-[0_6px_20px_rgb(17_17_17/0.06)]">
      <p className="t-small mb-1 font-semibold text-grey">{label}</p>
      <p className="t-h1 !text-[2.25rem]">{children}</p>
      {note && <p className="t-small mt-1 text-grey">{note}</p>}
    </div>
  );
}
