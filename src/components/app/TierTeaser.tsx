"use client";

import { TIER_ACCENTS, type TierId } from "@/design/tokens";
import { useI18n } from "@/i18n/I18nProvider";

const FAN: { id: TierId; rotate: number; x: string; y: number; z: number }[] = [
  { id: "striver", rotate: -10, x: "-62%", y: 18, z: 1 },
  { id: "dubai_flex", rotate: 0, x: "-50%", y: 0, z: 3 },
  { id: "saver", rotate: 10, x: "-38%", y: 18, z: 2 },
];

/** Fanned preview of result cards, so people can see what they'll get before signing up. */
export function TierTeaser() {
  const { m } = useI18n();
  return (
    <div aria-hidden="true" className="relative mx-auto h-56 w-full max-w-xs" dir="ltr">
      {FAN.map(({ id, rotate, x, y, z }) => {
        const a = TIER_ACCENTS[id];
        return (
          <div
            key={id}
            className="absolute left-1/2 top-0 flex h-52 w-36 flex-col justify-end rounded-[22px] p-3.5 shadow-[0_18px_40px_rgb(17_17_17/0.16)]"
            style={{ background: a.hex, color: a.on, transform: `translateX(${x}) translateY(${y}px) rotate(${rotate}deg)`, zIndex: z }}
          >
            <span className="mb-1 text-[10px] font-bold tracking-widest uppercase opacity-70">TEO</span>
            <span className="t-h3 leading-none">{m.tiers[id].name}</span>
          </div>
        );
      })}
    </div>
  );
}
