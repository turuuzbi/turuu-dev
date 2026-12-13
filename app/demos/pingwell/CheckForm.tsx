"use client";

import { useEffect, useRef, useState } from "react";

const regions = [
  ["Frankfurt", 38],
  ["London", 44],
  ["Virginia", 91],
  ["São Paulo", 182],
  ["Singapore", 203],
  ["Sydney", 247],
] as const;

export default function CheckForm({ id }: { id: string }) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [host, setHost] = useState("");
  const [shown, setShown] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    let h = "";
    try {
      h = new URL(url.includes("://") ? url : `https://${url}`).hostname;
    } catch {
      h = "";
    }
    if (!h.includes(".")) {
      setError("Type a web address, like yourstore.com");
      return;
    }
    setError("");
    setHost(h);
    setShown(0);
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(() => {
      setShown((n) => {
        if (n >= regions.length) {
          if (timer.current) clearInterval(timer.current);
          return n;
        }
        return n + 1;
      });
    }, 350);
  }

  return (
    <div className="w-full max-w-lg">
      <form onSubmit={submit} noValidate className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">
          Your website address
        </label>
        <input
          id={id}
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder="yourstore.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 rounded-lg border border-white/15 bg-white/5 px-4 py-3 font-mono text-sm text-white placeholder:text-white/40 focus:border-[#b7f34a] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-[#b7f34a] px-5 py-3 text-sm font-semibold text-[#0b0d10] hover:bg-[#c8f86f]"
        >
          Run a test check
        </button>
      </form>
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#ff9b9b]">
          {error}
        </p>
      )}
      {host && (
        <div
          aria-live="polite"
          className="mt-4 overflow-x-auto whitespace-pre rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-[13px] leading-6 text-white/80"
        >
          <p className="text-white/60">$ pingwell check {host}</p>
          {regions.slice(0, shown).map(([name, ms]) => (
            <p key={name}>
              <span className="text-[#b7f34a]">✓</span> {name.padEnd(10, " ")}{" "}
              <span className="text-white">200 OK</span> <span className="text-white/60">{ms}ms</span>
            </p>
          ))}
          {shown >= regions.length && (
            <p className="mt-2 whitespace-normal text-white/60">
              Demo only: nothing was really checked. In the real thing this runs every 30 seconds.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
