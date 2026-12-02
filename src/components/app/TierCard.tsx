"use client";

import { TIER_ACCENTS, type TierId } from "@/design/tokens";
import { useI18n } from "@/i18n/I18nProvider";
import { cx } from "@/components/ui/cx";

/**
 * The locked result card for the email gate: tier colour and name show through a
 * light blur; the numbers sit under a heavy blur so nothing leaks before unlock.
 */
export function LockedTierCard({ tier, className }: { tier: TierId; className?: string }) {
  const { m } = useI18n();
  const a = TIER_ACCENTS[tier];
  return (
    <div
      role="img"
      aria-label={`${m.gate.blurredLabel}: ${m.tiers[tier].name}`}
      className={cx("relative overflow-hidden rounded-[28px] p-5 shadow-[0_18px_40px_rgb(17_17_17/0.18)]", className)}
      style={{ background: a.hex, color: a.on }}
    >
      <div aria-hidden="true" className="blur-[3px] select-none">
        <p className="t-small font-bold tracking-widest uppercase opacity-70" lang="en" dir="ltr">
          TEO
        </p>
        <p className="t-mega !text-[clamp(2.75rem,14vw,4rem)] mt-6">{m.tiers[tier].name}</p>
      </div>
      <div aria-hidden="true" className="mt-5 grid grid-cols-3 gap-2 blur-md select-none" dir="ltr">
        {["████", "██%", "█████"].map((t, i) => (
          <div key={i} className="rounded-[14px] bg-white/80 p-3 text-center font-black text-ink">
            {t}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute end-4 top-4 grid size-10 place-items-center rounded-full bg-white/85 text-ink" aria-hidden="true">
        <svg viewBox="0 0 20 20" className="size-5">
          <path d="M6 9V6.5a4 4 0 1 1 8 0V9M5 9h10v8H5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}
