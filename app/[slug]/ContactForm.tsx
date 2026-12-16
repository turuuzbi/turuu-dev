"use client";

import { useState } from "react";

export default function ContactForm({ firstName }: { firstName: string }) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-lg font-semibold">Thanks, that's how it would work.</p>
        <p className="mt-2 text-stone-600">
          This is a demo, so nothing was sent. On the real site, {firstName} would get your message by email.
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-4 font-medium underline underline-offset-4">
          Try again
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6"
    >
      <label className="block">
        <span className="text-sm font-medium">Your name</span>
        <input required name="name" autoComplete="name" className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Phone or email</span>
        <input required name="contact" className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">What help do you need?</span>
        <textarea name="message" rows={4} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2.5 text-base" />
      </label>
      <button
        type="submit"
        className="w-full rounded-full px-6 py-3 text-base font-semibold text-white"
        style={{ background: "var(--accent)" }}
      >
        Send message
      </button>
      <p className="text-sm text-stone-500">Demo form: nothing is sent anywhere.</p>
    </form>
  );
}
