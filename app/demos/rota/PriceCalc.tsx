"use client";

import { useState } from "react";

export default function PriceCalc() {
  const [staff, setStaff] = useState(12);
  const free = staff <= 5;
  const monthly = staff * 4;

  return (
    <div className="mt-8 grid gap-6 rounded-3xl bg-[#f6d58e]/50 p-7 sm:grid-cols-[1fr_auto] sm:items-center">
      <div>
        <label htmlFor="staff-count" className="font-semibold">
          How many people are on your rota?
        </label>
        <div className="mt-4 flex items-center gap-4">
          <input
            id="staff-count"
            type="range"
            min={1}
            max={40}
            value={staff}
            onChange={(e) => setStaff(Number(e.target.value))}
            className="h-2 w-full max-w-md cursor-pointer accent-[#1f5c46]"
          />
          <span className="w-10 text-lg font-semibold tabular-nums">{staff}</span>
        </div>
      </div>
      <p aria-live="polite" className="text-right">
        {free ? (
          <>
            <span className="block text-3xl font-bold tracking-tight">$0</span>
            <span className="text-sm text-[#3c4741]">on the free plan</span>
          </>
        ) : (
          <>
            <span className="block text-3xl font-bold tracking-tight tabular-nums">${monthly}/mo</span>
            <span className="text-sm text-[#3c4741]">about ${(monthly / 4.33).toFixed(0)} a week</span>
          </>
        )}
      </p>
    </div>
  );
}
