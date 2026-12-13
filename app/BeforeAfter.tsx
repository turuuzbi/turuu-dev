"use client";

import Image from "next/image";
import { useState } from "react";

type Side = { src: string; alt: string; label: string };

export default function BeforeAfter({
  before,
  after,
  domain,
  href,
}: {
  before: Side;
  after: Side;
  domain: string;
  href?: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <figure className="self-start overflow-hidden rounded-md border border-ink/15 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_12px_30px_-18px_rgba(40,30,10,0.35)]">
      <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/60 px-3 py-1.5 font-mono text-[11px] text-muted">
        <span>{domain}</span>
        {href ? (
          <a href={href} target="_blank" rel="noreferrer" className="text-ink/80 hover:text-ink">
            open ↗
          </a>
        ) : null}
      </div>

      <div className="relative select-none has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-[-2px] has-[input:focus-visible]:outline-red">
        <Image
          src={after.src}
          alt={after.alt}
          width={1425}
          height={813}
          className="block h-auto w-full"
          sizes="(min-width: 1024px) 900px, 100vw"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image
            src={before.src}
            alt={before.alt}
            width={1425}
            height={813}
            className="block h-auto w-full"
            sizes="(min-width: 1024px) 900px, 100vw"
          />
        </div>

        <span
          className="pointer-events-none absolute left-2 top-2 rounded-sm bg-ink/85 px-2 py-0.5 font-mono text-[11px] text-paper transition-opacity"
          style={{ opacity: pos > 14 ? 1 : 0 }}
        >
          {before.label}
        </span>
        <span
          className="pointer-events-none absolute right-2 top-2 rounded-sm bg-ink/85 px-2 py-0.5 font-mono text-[11px] text-paper transition-opacity"
          style={{ opacity: pos < 86 ? 1 : 0 }}
        >
          {after.label}
        </span>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-paper shadow-[0_0_0_1px_rgba(29,27,23,0.35)]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-ink/25 bg-paper font-mono text-xs text-ink shadow-md">
            ⇆
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Slide to compare: ${before.label} on the left, ${after.label} on the right`}
          aria-valuetext={`${pos}% ${before.label}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          style={{ touchAction: "pan-y" }}
        />
      </div>
    </figure>
  );
}
