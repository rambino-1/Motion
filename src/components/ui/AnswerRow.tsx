"use client";

import type { ReactNode } from "react";
import { cx } from "./cx";

type Option = { value: string; label: ReactNode; emoji?: string; icon?: ReactNode; ariaLabel?: string };

/** Stacked glass answer rows. Single choice; the selected row brightens and lifts. */
export function AnswerRows({
  options,
  value,
  onChange,
  label,
}: {
  options: Option[];
  value: string | null;
  onChange: (value: string) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-col gap-3">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={o.ariaLabel}
            onClick={() => onChange(o.value)}
            className={cx(
              "glass flex min-h-16 w-full items-center gap-4 rounded-[20px] px-5 text-start text-lg font-semibold",
              "transition-[transform,background-color,box-shadow] duration-200",
              "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink",
              selected
                ? "-translate-y-0.5 bg-white/95! shadow-[0_12px_32px_rgb(255_61_139/0.22)] ring-2 ring-pink"
                : "hover:bg-white/75",
            )}
          >
            {(o.icon || o.emoji) && (
              <span aria-hidden="true" className={o.icon ? "grid size-7 shrink-0 place-items-center" : "text-2xl"}>
                {o.icon ?? o.emoji}
              </span>
            )}
            <span className="flex-1">{o.label}</span>
            <span
              aria-hidden="true"
              className={cx(
                "grid size-6 shrink-0 place-items-center rounded-full border-2 transition-colors",
                selected ? "border-pink bg-pink" : "border-ink/25",
              )}
            >
              {selected && <span className="size-2 rounded-full bg-ink" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
