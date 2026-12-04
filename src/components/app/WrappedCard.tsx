import { cardPalette } from "@/lib/vibe/cardPalette";
import type { ArchetypeId } from "@/lib/vibe/archetypes";
import { splitDisplayName } from "@/lib/vibe/shareTargets";
import { VibeScene } from "./VibeScene";

export type WrappedStats = {
  fridayLabel: string;
  fridayValue: string;
  bonusLabel: string;
  bonusValue: string;
  firstName?: string | null;
  tab: string;
};

/**
 * The share card. Dark field tinted with this vibe's own colour, a circle scene,
 * the name, and two columns from the person's Friday and bonus picks. No money.
 */
export function WrappedCard({
  id,
  name,
  line,
  stats,
  headingId,
}: {
  id: ArchetypeId;
  name: string;
  line: string;
  stats: WrappedStats;
  headingId?: string;
}) {
  const p = cardPalette(id);
  const lines = splitDisplayName(name);
  return (
    <article
      className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] px-4 pt-4 pb-4"
      style={{ background: p.card, color: p.ink }}
    >
      <div
        className="absolute inset-y-5 end-0 flex w-8 items-center justify-center"
        style={{ background: `linear-gradient(${p.bg}, ${p.accent})`, color: p.tabInk }}
        aria-hidden="true"
      >
        <span className="origin-center -rotate-90 text-[10px] font-extrabold tracking-[0.16em] whitespace-nowrap rtl:rotate-90 rtl:tracking-normal">
          {stats.tab}
        </span>
      </div>

      <div className="relative mx-auto mt-2 aspect-square w-[68%] max-w-[240px]">
        <div className="absolute -inset-2 rounded-full" style={{ boxShadow: `0 0 0 3px ${p.accent}` }} />
        <div className="absolute inset-0 overflow-hidden rounded-full">
          <VibeScene id={id} />
        </div>
        <Sparkles color={p.accent} />
        <p
          className="absolute -bottom-3 start-0 z-10 max-w-[92%] -rotate-6 rounded-full px-3 py-1 text-start text-[13px] leading-tight font-extrabold shadow-md rtl:rotate-6"
          style={{ background: p.sticker, color: p.stickerInk }}
        >
          {line}
        </p>
      </div>

      <h2 id={headingId} className="font-condensed mt-6 pe-8 text-[2.35rem] leading-[0.86] font-extrabold tracking-[-0.03em]">
        {lines.map((part) => (
          <span key={part} className="block">
            {part}
          </span>
        ))}
      </h2>

      <div className="mt-3 me-8 h-px" style={{ background: p.line }} />

      <div className="mt-3 me-8 grid grid-cols-2 gap-3">
        <Stat label={stats.fridayLabel} value={stats.fridayValue} />
        <Stat label={stats.bonusLabel} value={stats.bonusValue} />
      </div>
      {stats.firstName && (
        <p className="mt-3 me-8">
          <span className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold" style={{ background: p.bg, color: p.on }}>
            {stats.firstName}
          </span>
        </p>
      )}
    </article>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-bold tracking-[0.14em] text-white/70 rtl:tracking-normal">{label}</p>
      <p className="font-condensed mt-0.5 text-[1.15rem] leading-tight font-extrabold">{value}</p>
    </div>
  );
}

function Sparkles({ color }: { color: string }) {
  const spots = [
    [8, 18],
    [86, 6],
    [96, 40],
    [4, 62],
  ];
  return (
    <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)]" aria-hidden="true">
      {spots.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 2.2} V${y + 2.2} M${x - 2.2} ${y} H${x + 2.2}`} stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      ))}
    </svg>
  );
}
