import { cx } from "./cx";

/**
 * ⚠️ PLACEHOLDER dirham symbol — NOT the official Central Bank of the UAE artwork.
 * Replace the <path> data with the official file before launch (spec §4, open items).
 * Sized to numeral cap height, sits on the baseline, never smaller than 12px
 * (CLAUDE.md rule 11). Does not rely on the U+20C3 glyph being in system fonts.
 */
export function DirhamSymbol({ className, label = "AED" }: { className?: string; label?: string }) {
  return (
    <svg
      role="img"
      aria-label={label}
      data-placeholder="dirham-symbol"
      viewBox="0 0 24 28"
      className={cx("inline-block shrink-0 align-baseline", className)}
      style={{ height: "max(0.73em, 12px)", width: "auto" }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2.5V25.5" />
        <path d="M6 2.5H11C18 2.5 21.5 8 21.5 14S18 25.5 11 25.5H6" />
        <path d="M1.5 11H23" />
        <path d="M1.5 17H23" />
      </g>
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
    <span dir="ltr" className={cx("inline-flex items-baseline gap-[0.14em] whitespace-nowrap tabular-nums", className)}>
      <DirhamSymbol />
      <span>{formatAmount(value)}</span>
    </span>
  );
}
