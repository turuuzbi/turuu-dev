import Image from "next/image";

export function Squiggle() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 18"
      preserveAspectRatio="none"
      className="absolute -bottom-2 left-0 h-3 w-full text-red"
    >
      <path
        d="M2 11 C 40 3, 70 16, 110 9 S 190 4, 230 10 S 280 13, 298 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Shot({
  src,
  alt,
  domain,
  href,
  height = 813,
}: {
  src: string;
  alt: string;
  domain: string;
  href?: string;
  height?: number;
}) {
  const frame = (
    <figure className="overflow-hidden rounded-md border border-ink/15 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_12px_30px_-18px_rgba(40,30,10,0.35)]">
      <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/60 px-3 py-1.5 font-mono text-[11px] text-muted">
        <span>{domain}</span>
        {href ? <span className="text-ink/80">open ↗</span> : null}
      </div>
      <Image
        src={src}
        alt={alt}
        width={1425}
        height={height}
        className="block h-auto w-full"
        sizes="(min-width: 1024px) 900px, 100vw"
      />
    </figure>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block transition-transform hover:-translate-y-0.5">
      {frame}
    </a>
  ) : (
    frame
  );
}

export function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
      <span className="text-red">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}

