/**
 * Soft colour backdrop for glass to float over.
 * PLACEHOLDER for photography (spec §4: everyday Dubai life). Swap for real images later.
 */
export function Backdrop({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="absolute -top-16 -start-10 size-64 rounded-full bg-pink/45 blur-3xl" />
      <div className="absolute top-24 -end-12 size-56 rounded-full bg-tier-dreamer/40 blur-3xl" />
      <div className="absolute -bottom-10 start-1/4 size-60 rounded-full bg-tier-dubai-flex/50 blur-3xl" />
    </div>
  );
}
