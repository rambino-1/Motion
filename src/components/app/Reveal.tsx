"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { useI18n } from "@/i18n/I18nProvider";
import { track } from "@/lib/analytics";

const BEAT_MS = 1000;

/** Three ~1s beats, skippable. Reduced motion: a short static state, then the result. */
export function Reveal({ onDone }: { onDone: () => void }) {
  const { m } = useI18n();
  const [beat, setBeat] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    track("reveal_start");
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    if (r) {
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
    const timers = [1, 2].map((i) => setTimeout(() => setBeat(i), i * BEAT_MS));
    timers.push(setTimeout(onDone, 3 * BEAT_MS));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  const text = reduced ? m.reveal.beats[2] : m.reveal.beats[beat];

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 py-10 text-center">
      <div className="flex gap-2" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-3 rounded-full bg-pink transition-opacity duration-300"
            style={{ opacity: reduced || i <= beat ? 1 : 0.2 }}
          />
        ))}
      </div>
      <p key={text} className="t-h1 teo-enter" role="status" aria-live="polite">
        {text}
      </p>
      <p className="t-small text-grey">{m.result.benchmarks}</p>
      <Button
        variant="ghost"
        fullWidth={false}
        className="min-h-12 px-5 text-base"
        onClick={() => {
          track("reveal_skip");
          onDone();
        }}
      >
        {m.reveal.skip}
      </Button>
    </div>
  );
}
