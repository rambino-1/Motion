/** Thin pink progress bar. Fill grows from the inline start, so it mirrors in RTL. */
export function ProgressBar({ step, total, label }: { step: number; total: number; label: string }) {
  const pct = Math.max(0, Math.min(100, (step / total) * 100));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={step}
      className="flex h-1.5 w-full overflow-hidden rounded-full bg-ink/10"
    >
      <div className="h-full rounded-full bg-pink transition-[width] duration-300 ease-out" style={{ width: `${pct}%` }} />
    </div>
  );
}
