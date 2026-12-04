"use client";

import { cx } from "@/components/ui/cx";
import { useI18n } from "@/i18n/I18nProvider";
import { VIBE_COLORS, VIBE_GLYPH, type ArchetypeId } from "@/lib/vibe/archetypes";

/**
 * The archetype card. Same grid and polish for all eight (CLAUDE.md rule 4).
 * Never shows money, prices or budget words (rule 5).
 */
export function VibeCard({
  id,
  size = "lg",
  label,
  headingId,
  className,
  pop = false,
}: {
  id: ArchetypeId;
  size?: "lg" | "md" | "sm";
  /** Small line above the name, e.g. "My Dubai vibe" or a friend's first name. */
  label?: string;
  headingId?: string;
  className?: string;
  pop?: boolean;
}) {
  const { m } = useI18n();
  const v = m.vibes[id];
  const c = VIBE_COLORS[id];
  const big = size === "lg";
  const small = size === "sm";

  return (
    <article
      aria-labelledby={headingId}
      className={cx(
        "relative isolate overflow-hidden",
        big ? "rounded-[28px] p-6 pt-7" : small ? "rounded-[20px] p-4" : "rounded-[24px] p-5",
        className,
      )}
      style={{ background: c.bg, color: c.on }}
    >
      {/* Two-colour badge: same shapes for every archetype, only the colours change. */}
      <span
        aria-hidden="true"
        className={cx("absolute -z-10 rounded-full", big ? "-end-10 -top-10 size-44" : "-end-6 -top-6 size-24")}
        style={{ background: c.accent, opacity: 0.9 }}
      />
      <span
        aria-hidden="true"
        className={cx("absolute -z-10 rounded-full", big ? "-bottom-16 -start-12 size-40" : "-bottom-10 -start-8 size-20")}
        style={{ border: `${big ? 18 : 10}px solid ${c.accent}`, opacity: 0.55 }}
      />
      <span aria-hidden="true" className={cx("absolute end-4 top-4 leading-none", big ? "text-5xl" : small ? "text-2xl" : "text-3xl")}>
        {VIBE_GLYPH[id]}
      </span>

      {label && <p className={cx("font-bold opacity-85", small ? "text-xs" : "t-small", big && "min-h-12 pe-14")}>{label}</p>}
      <h2
        id={headingId}
        className={cx(
          "font-display font-black tracking-[-0.04em] [overflow-wrap:normal]",
          pop && "teo-pop",
          big ? "mt-1 mb-3 text-[clamp(2.25rem,11vw,3.5rem)] leading-[0.95]" : small ? "mt-0.5 mb-1 text-xl leading-tight" : "mt-1 mb-2 text-3xl leading-none",
          !big && "pe-12",
        )}
      >
        {v.name}
      </h2>
      <p className={cx("font-bold", big ? "t-h3 mb-5" : small ? "text-sm" : "t-body mb-3")}>{v.line}</p>
      {!small && (
        <ul className="flex flex-wrap gap-2" aria-label={v.name}>
          {v.places.map((p) => (
            <li
              key={p}
              className={cx("rounded-full font-semibold", big ? "px-3 py-1.5 text-sm" : "px-2.5 py-1 text-xs")}
              style={{ background: c.on === "#FFFFFF" ? "rgb(255 255 255 / 0.18)" : "rgb(17 17 17 / 0.1)" }}
            >
              {p}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
