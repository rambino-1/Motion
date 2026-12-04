"use client";

import { useRef, useState } from "react";
import { cardPalette } from "@/lib/vibe/cardPalette";
import type { ArchetypeId } from "@/lib/vibe/archetypes";
import { WrappedCard, type WrappedStats } from "./WrappedCard";

export type Slide =
  | { kind: "vibe"; id: ArchetypeId; name: string; line: string; stats: WrappedStats }
  | { kind: "friday"; id: ArchetypeId; kicker: string; title: string; body: string }
  | { kind: "compare"; id: ArchetypeId; title: string; body: string; cta: string; onClick: () => void };

/**
 * Peeking neighbours, snap, and dots. The first card is the shareable vibe.
 */
export function CardCarousel({ slides, label }: { slides: Slide[]; label: string }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  function onScroll() {
    const el = scroller.current;
    if (!el) return;
    const width = el.firstElementChild?.getBoundingClientRect().width ?? 1;
    const gap = 12;
    setPage(Math.min(slides.length - 1, Math.max(0, Math.round(Math.abs(el.scrollLeft) / (width + gap)))));
  }

  function go(i: number) {
    const el = scroller.current;
    const child = el?.children[i] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", inline: "center", block: "nearest" });
  }

  return (
    <div>
      <div
        ref={scroller}
        onScroll={onScroll}
        aria-label={label}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[10%] pb-1 [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide, i) => (
          <div key={slide.kind} className="w-[82%] shrink-0 snap-center">
            <SlideFace slide={slide} headingId={i === 0 ? "vibe-name" : undefined} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-center gap-2" role="tablist" aria-label={label}>
        {slides.map((slide, i) => (
          <button
            key={slide.kind}
            type="button"
            role="tab"
            aria-selected={page === i}
            aria-label={`${i + 1}`}
            onClick={() => go(i)}
            className="h-2.5 w-2.5 rounded-full"
            style={{ background: page === i ? "#FF3D8B" : "rgba(17,17,17,0.2)" }}
          />
        ))}
      </div>
    </div>
  );
}

function SlideFace({ slide, headingId }: { slide: Slide; headingId?: string }) {
  if (slide.kind === "vibe") {
    return (
      <div className="h-[460px]">
        <WrappedCard id={slide.id} name={slide.name} line={slide.line} stats={slide.stats} headingId={headingId} />
      </div>
    );
  }
  const p = cardPalette(slide.id);
  if (slide.kind === "friday") {
    return (
      <article className="flex h-[460px] flex-col justify-end rounded-[28px] p-6" style={{ background: p.card, color: p.ink }}>
        <p className="text-[11px] font-bold tracking-[0.16em] text-white/70 rtl:tracking-normal">{slide.kicker}</p>
        <h2 className="font-condensed mt-2 text-[2.4rem] leading-[0.9] font-extrabold">{slide.title}</h2>
        <p className="mt-4 text-base font-semibold text-white/80">{slide.body}</p>
      </article>
    );
  }
  return (
    <article className="flex h-[460px] flex-col justify-end rounded-[28px] p-6" style={{ background: p.card, color: p.ink }}>
      <h2 className="font-condensed text-[2.4rem] leading-[0.9] font-extrabold">{slide.title}</h2>
      <p className="mt-3 text-base font-semibold text-white/80">{slide.body}</p>
      <button
        type="button"
        onClick={slide.onClick}
        className="mt-6 min-h-12 rounded-full px-5 text-base font-extrabold"
        style={{ background: "#FF3D8B", color: "#111" }}
      >
        {slide.cta}
      </button>
    </article>
  );
}
