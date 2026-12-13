"use client";

import { useEffect, useRef, useState } from "react";

export default function DemoCarousel({ slides, labels }: { slides: React.ReactNode[]; labels: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      setActive(Math.max(0, Math.min(slides.length - 1, i)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    const n = (i + slides.length) % slides.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: n * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Landing page demos">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pick a demo">
          {labels.map((l, i) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={active === i}
              onClick={() => go(i)}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors ${
                active === i ? "border-ink bg-ink text-paper" : "border-ink/20 text-ink/75 hover:border-ink/50"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous demo"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 hover:border-ink/60"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next demo"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 hover:border-ink/60"
          >
            →
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Demos, scroll sideways"
      >
        {slides.map((s, i) => (
          <div
            key={labels[i]}
            className="w-full shrink-0 snap-start px-0.5 pb-2"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${labels[i]}`}
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
