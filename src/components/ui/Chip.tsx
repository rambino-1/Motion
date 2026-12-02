"use client";

import { cx } from "./cx";

/** Toggle chip for multi/optional tags (housing, send/save, biggest spend). */
export function Chip({
  selected,
  onToggle,
  children,
}: {
  selected: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={cx(
        "inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-base font-semibold",
        "transition-[transform,background-color] duration-150 active:scale-[0.97]",
        "focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ink",
        selected ? "bg-pink text-ink" : "glass text-ink hover:bg-white/80",
      )}
    >
      {selected && (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {children}
    </button>
  );
}
