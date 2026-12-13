"use client";

import { useState } from "react";

const plans = [
  {
    name: "Hobby",
    monthly: 0,
    blurb: "For a side project or one small shop.",
    items: ["5 monitors", "Checks every 3 minutes", "Email alerts", "One status page"],
  },
  {
    name: "Pro",
    monthly: 12,
    blurb: "For a business whose site is how it makes money.",
    items: ["50 monitors", "Checks every 30 seconds", "Slack, SMS and webhook alerts", "SSL and domain expiry warnings"],
    dark: true,
  },
  {
    name: "Team",
    monthly: 39,
    blurb: "For agencies looking after client sites.",
    items: ["200 monitors", "Everything in Pro", "On-call rotations", "Status pages on your own domain"],
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <div>
      <div className="mt-8 inline-flex rounded-lg border border-white/15 p-1 text-sm" role="group" aria-label="Billing period">
        {[false, true].map((y) => (
          <button
            key={String(y)}
            type="button"
            aria-pressed={yearly === y}
            onClick={() => setYearly(y)}
            className={`rounded-md px-4 py-1.5 ${yearly === y ? "bg-white text-[#0b0d10]" : "text-white/75 hover:text-white"}`}
          >
            {y ? "Yearly, 2 months free" : "Monthly"}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {plans.map((p) => {
          const price = yearly ? Math.round((p.monthly * 10) / 12) : p.monthly;
          return (
            <div
              key={p.name}
              className={`rounded-2xl border p-7 ${p.dark ? "border-[#b7f34a]/60 bg-[#b7f34a]/[0.06]" : "border-white/10 bg-white/[0.03]"}`}
            >
              <h3 className="font-mono text-sm uppercase tracking-wider text-white/70">{p.name}</h3>
              <p className="mt-4 text-4xl font-semibold tracking-tight">
                {p.monthly === 0 ? "Free" : `$${price}`}
                {p.monthly > 0 && <span className="text-base font-normal text-white/60"> / month</span>}
              </p>
              <p className="mt-2 text-sm text-white/70">
                {p.monthly > 0 && yearly ? `$${p.monthly * 10} billed once a year. ` : ""}
                {p.blurb}
              </p>
              <ul className="mt-6 space-y-2.5 text-[15px] text-white/85">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span aria-hidden className="text-[#b7f34a]">→</span>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
