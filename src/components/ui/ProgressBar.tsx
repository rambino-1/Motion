/**
 * Segmented progress bar ("3 of 6"). Segments fill from the inline start, so the
 * bar mirrors automatically in RTL. Steady, honest progress: one segment per question.
 */
export function ProgressBar({ step, total, label }: { step: number; total: number; label: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} className="flex w-full gap-1.5">
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-pink transition-[width] duration-300 ease-out"
            style={{ width: i < step ? "100%" : "0%" }}
          />
        </div>
      ))}
    </div>
  );
}
