"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app/AppShell";
import { Button, DirhamAmount } from "@/components/ui";
import { TIER_ACCENTS, type TierId } from "@/design/tokens";
import { useI18n } from "@/i18n/I18nProvider";
import { useQuiz } from "@/lib/quiz/QuizProvider";
import { countryByCode } from "@/lib/quiz/countries";
import type { Answers } from "@/lib/quiz/types";
import { track } from "@/lib/analytics";
import { TIER_ACCENTS as ACCENTS } from "@/design/tokens";
import type { Guide } from "@/lib/guides";

export type ResultData = {
  answers: Answers;
  tier: TierId;
  /** null when not working right now (no income to compare against). */
  moneyLeft: number | null;
  housingShare: number | null;
  home: { code: string; amount: number; source: string } | null;
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || (typeof window !== "undefined" ? window.location.origin : "");

/**
 * mode "full": unlocked — tier + three tiles + share.
 * mode "limited": gate skipped — tier only, no numbers, with a way back to unlock.
 */
export function ResultView({
  data,
  mode = "full",
  animate = false,
  manageToken = null,
  onUnlock,
  guide,
}: {
  /** Lifestyle variant: free Dubai Guide matched to the tier (shown after unlock). */
  guide?: Guide;
  data: ResultData;
  mode?: "full" | "limited";
  animate?: boolean;
  manageToken?: string | null;
  onUnlock?: () => void;
}) {
  const { m, locale } = useI18n();
  const { reset } = useQuiz();
  const router = useRouter();
  const accent = TIER_ACCENTS[data.tier];
  const tier = m.tiers[data.tier];
  const country = countryByCode(data.answers.homeCountry);

  async function share() {
    const text = m.result.shareText(tier.name);
    const url = SITE_URL || window.location.origin;
    if (navigator.share) {
      track("share_tap", { method: "web_share", tier: data.tier });
      try {
        await navigator.share({ title: "TEO", text, url });
      } catch {}
      return;
    }
    track("share_tap", { method: "whatsapp", tier: data.tier });
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener");
  }

  return (
    <div className={animate ? "teo-unblur" : undefined}>
      {/* Identity first: full-bleed tier colour, huge name. */}
      <div style={{ background: accent.hex, color: accent.on }}>
        <AppShell footer={false} fullHeight={false}>
          <section className="pt-14 pb-12" aria-labelledby="tier-name">
            <p className="t-h3 mb-2 opacity-80">{m.result.youAre}</p>
            <h1 id="tier-name" className="t-mega teo-pop mb-6 !text-[clamp(3.5rem,19vw,6.5rem)] break-words">
              {tier.name}
            </h1>
            <p className="t-h2 mb-3 max-w-[18ch] !font-bold">{tier.verdict}</p>
            <p className="t-body font-semibold opacity-80">{tier.caption}</p>
          </section>
        </AppShell>
      </div>

      <main className="mx-auto w-full max-w-md px-4 pt-6 pb-4">
        {mode === "limited" ? (
          <div className="-mt-12 mb-6 rounded-[20px] border border-ink/10 bg-white p-5 shadow-[0_10px_30px_rgb(17_17_17/0.08)]">
            <p className="t-h3 mb-1">{m.limited.title}</p>
            <p className="t-small mb-4 text-ink/75">{m.limited.body}</p>
            <Button variant="secondary" onClick={onUnlock}>
              {m.limited.cta}
            </Button>
          </div>
        ) : (
        <>
        {/* No income right now: tier (+ guide) only — no money-left, housing share or home-currency tiles. */}
        {data.moneyLeft !== null && data.housingShare !== null && (
        <>
        <div className="-mt-12 mb-4 flex flex-col gap-3">
          <Tile label={m.result.tiles.moneyLeft}>
            <DirhamAmount value={data.moneyLeft} />
          </Tile>
          <Tile label={m.result.tiles.housingShare}>
            <span dir="ltr">{Math.round(data.housingShare)}%</span>
          </Tile>
          {country && data.home ? (
            <Tile label={m.result.tiles.home(country[locale])} note={m.result.tiles.fxNote(data.home.source)}>
              <span dir="ltr">
                {new Intl.NumberFormat("en-US", { style: "currency", currency: data.home.code, currencyDisplay: "code", maximumFractionDigits: 0 })
                  .format(data.home.amount)
                  .replace(/ /g, " ")}
              </span>
            </Tile>
          ) : country ? null /* country chosen but FX unavailable: hide the tile (spec §5) */ : (
            <Link
              href="/quiz?step=home"
              className="glass flex min-h-16 items-center justify-between rounded-[20px] border-dashed! border-ink/20! px-5 font-semibold shadow-none"
            >
              {m.result.tiles.addHome}
              <span aria-hidden="true" className="text-xl">
                +
              </span>
            </Link>
          )}
        </div>
        <p className="t-small mb-6 text-grey">{m.result.benchmarks}</p>
        </>
        )}
        {guide && (
          <section aria-labelledby="guide-title" className="mb-8">
            <p className="t-label mb-1 text-grey">{m.guide.title}</p>
            <h2 id="guide-title" className="t-h2 mb-1">
              {guide.name[locale]}
            </h2>
            <p className="t-body mb-4 text-ink/80">{guide.intro[locale]}</p>
            <ol className="flex flex-col gap-2">
              {guide.items.map((g, i) => (
                <li key={i} className="flex items-start gap-3 rounded-[18px] border border-ink/10 bg-white p-4">
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center rounded-full text-sm font-black"
                    style={{ background: ACCENTS[data.tier].hex, color: ACCENTS[data.tier].on }}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold">{g.title[locale]}</span>
                    <span className="t-small text-grey">
                      {m.guide.priceBands[g.priceBand] ?? g.priceBand} ·{" "}
                      <span dir="ltr">{g.area}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            {/* TODO: email the guide too, once an email provider is chosen. */}
          </section>
        )}
        </>
        )}

        <div className="flex flex-col items-center gap-2">
          <Button onClick={share}>
            {m.result.share}
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M10 13V3m0 0L6 7m4-4 4 4M4 11v5h12v-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
          <Button
            variant="ghost"
            fullWidth={false}
            className="min-h-12 px-4 text-base"
            onClick={() => {
              reset();
              router.push("/quiz");
            }}
          >
            {m.result.retake}
          </Button>
        </div>

        <p className="t-small mt-8 rounded-[18px] bg-soft p-4 text-grey">{m.result.disclaimer}</p>

        <footer className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 py-6 text-sm text-grey">
          <Link href="/privacy" className="underline-offset-4 hover:underline" onClick={() => track("privacy_view")}>
            {m.common.privacy}
          </Link>
          {manageToken && (
            <Link href={`/preferences?t=${manageToken}`} className="underline-offset-4 hover:underline">
              {m.preferences.manage}
            </Link>
          )}
        </footer>
      </main>
    </div>
  );
}

function Tile({ label, children, note }: { label: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="rounded-[20px] border border-ink/10 bg-white p-5 shadow-[0_10px_30px_rgb(17_17_17/0.08)]">
      <p className="t-small mb-1 font-semibold text-grey">{label}</p>
      <p className="t-h1 !text-[2.5rem]">{children}</p>
      {note && <p className="t-small mt-1 text-grey">{note}</p>}
    </div>
  );
}
