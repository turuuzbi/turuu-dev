"use client";

import { useState } from "react";

export default function WaitlistForm({ id, dark = false }: { id: string; dark?: boolean }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("That email doesn't look right.");
      return;
    }
    setError("");
    setDone(true);
  }

  if (done) {
    return (
      <p role="status" className={`rounded-xl px-4 py-3 text-sm ${dark ? "bg-white/10 text-white" : "bg-[#e6f0ea] text-[#1f3d30]"}`}>
        You&apos;re on the list. We&apos;ll email {email} when your spot opens.
        <span className="block opacity-70">(This is a demo, so nothing was actually sent.)</span>
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-md">
      <div className={`flex gap-2 rounded-2xl p-1.5 ${dark ? "bg-white/10" : "bg-white shadow-sm ring-1 ring-black/10"}`}>
        <label htmlFor={id} className="sr-only">
          Work email
        </label>
        <input
          id={id}
          type="email"
          autoComplete="email"
          placeholder="you@yourcafe.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`min-w-0 flex-1 rounded-xl bg-transparent px-3 text-[15px] outline-none ${
            dark ? "text-white placeholder:text-white/60" : "text-[#1b2620] placeholder:text-[#6b746e]"
          }`}
        />
        <button
          type="submit"
          className={`shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
            dark ? "bg-[#f6d58e] text-[#1b2620] hover:bg-[#f9e2ae]" : "bg-[#1f5c46] text-white hover:bg-[#184a38]"
          }`}
        >
          Join the waitlist
        </button>
      </div>
      {error ? (
        <p role="alert" className={`mt-2 text-sm ${dark ? "text-[#ffd2c2]" : "text-[#b4361a]"}`}>
          {error}
        </p>
      ) : null}
    </form>
  );
}
