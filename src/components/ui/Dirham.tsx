"use client";

import { useId } from "react";
import { cx } from "./cx";

/**
 * UAE dirham sign for private money screens only. Never on a share card.
 *
 * The outline is the filled glyph from the Central Bank of the UAE
 * "Guidelines for the National Currency Symbol" (metrics page). The official
 * SVG zip returned 403, so this path is the swappable stand-in for that file:
 * replace OUTER / HOLES if CBUAE publishes a new master.
 *
 * CBUAE says the sign is for the public and for businesses beside numerals,
 * and is not a logo. © Central Bank of the UAE.
 * It sits to the left of the number, at numeral height, and never under 12px.
 * It does not rely on U+20C3 being in a system font.
 */
const OUTER = "M114.08 53.00 L114.98 52.15 L114.98 54.73 C114.98 60.40 111.01 65.01 106.12 65.01 L98.32 65.01 C92.86 87.76 74.25 100.00 46.57 100.00 C28.95 100.00 26.68 100.00 9.99 100.00 C9.99 100.00 15.00 95.79 15.00 82.53 L15.00 65.00 L5.77 65.00 C3.98 65.00 2.30 65.69 0.90 67.00 L0.00 67.85 L0.00 65.27 C0.00 59.60 3.97 54.99 8.86 54.99 L15.00 54.99 L15.00 44.99 L5.77 44.99 C3.98 44.99 2.30 45.68 0.90 47.00 L0.00 47.84 L0.00 45.27 C0.00 39.60 3.97 34.99 8.86 34.99 L15.00 34.99 L15.00 16.69 C15.00 3.80 9.99 0.00 9.99 0.00 L46.57 0.00 C75.12 0.00 93.13 12.32 98.38 35.01 L109.21 35.01 C111.00 35.01 112.68 34.31 114.08 33.00 L114.98 32.16 L114.98 34.73 C114.98 40.40 111.01 45.01 106.12 45.01 L99.82 45.00 C99.93 46.63 99.99 48.30 99.99 50.01 C99.99 51.71 99.93 53.38 99.81 55.00 L109.21 55.00 C111.00 55.00 112.68 54.31 114.08 53.00 Z";
const HOLES = "M82.47 50.00 C82.47 51.72 82.43 53.39 82.36 55.00 L29.99 54.99 L29.99 44.99 L82.36 45.00 C82.43 46.62 82.47 48.29 82.47 50.00 Z M45.42 5.00 C67.27 5.53 77.97 16.11 81.30 35.00 L29.99 35.00 L29.99 5.00 L45.42 5.00 Z M29.99 94.99 L29.99 65.00 L81.33 65.00 C77.77 85.88 65.86 94.99 45.28 94.99 L29.99 94.99 Z";

export function DirhamSymbol({ className, label = "AED" }: { className?: string; label?: string }) {
  const id = "dhm" + useId().replace(/:/g, "");
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 114.98 100"
      className={cx("inline-block shrink-0", className)}
      style={{ height: "max(0.72em, 12px)", width: "auto" }}
    >
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="114.98" height="100">
        <path fill="#fff" d={OUTER} />
        <path fill="#000" d={HOLES} />
      </mask>
      <rect width="114.98" height="100" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}

/** Western digits in both locales; symbol always to the left of the number. */
export function formatAmount(n: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);
}

export function DirhamAmount({ value, className }: { value: number; className?: string }) {
  return (
    // Force LTR so the symbol stays left of the number inside RTL text.
    <span dir="ltr" className={cx("inline-flex items-baseline gap-[0.18em] whitespace-nowrap tabular-nums", className)}>
      <DirhamSymbol />
      <span>{formatAmount(value)}</span>
    </span>
  );
}
