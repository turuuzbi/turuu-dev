"use client";

import { useMemo, useState } from "react";
import { Booking, CLOSE, OPEN, addDays, money, parseYmd, services, staff, svcById } from "./data";

function mondayOf(d: string) {
  const dow = parseYmd(d).getDay();
  return addDays(d, dow === 0 ? -6 : 1 - dow);
}

function openMinutes(from: string, to: string, staffId: string) {
  let m = 0;
  for (let d = from; d < to; d = addDays(d, 1)) {
    const dow = parseYmd(d).getDay();
    if (dow === 0) continue;
    if (dow === 6) {
      if (staffId !== "jo") m += 13 * 60 - OPEN;
    } else m += CLOSE - OPEN;
  }
  return m;
}

export default function Reports({ bookings, today }: { bookings: Booking[]; today: string }) {
  const [hover, setHover] = useState<number | null>(null);

  const data = useMemo(() => {
    const thisMon = mondayOf(today);
    const weeks = Array.from({ length: 8 }, (_, i) => {
      const start = addDays(thisMon, (i - 7) * 7);
      const end = addDays(start, 7);
      const inWeek = bookings.filter((b) => b.date >= start && b.date < end && b.status === "done");
      return { start, total: inWeek.reduce((n, b) => n + svcById[b.serviceId].price, 0), count: inWeek.length };
    });

    const from = addDays(today, -28);
    const last4 = bookings.filter((b) => b.date >= from && b.date < today);
    const done4 = last4.filter((b) => b.status === "done");
    const bySvc = services
      .map((s) => ({ s, total: done4.filter((b) => b.serviceId === s.id).reduce((n) => n + s.price, 0), n: done4.filter((b) => b.serviceId === s.id).length }))
      .sort((a, b) => b.total - a.total);
    const util = staff.map((s) => {
      const mins = last4.filter((b) => b.staffId === s.id && b.status !== "cancelled").reduce((n, b) => n + svcById[b.serviceId].mins, 0);
      return { s, pct: Math.round((mins / openMinutes(from, today, s.id)) * 100) };
    });
    const kept = last4.filter((b) => b.status !== "cancelled");
    const noShows = kept.filter((b) => b.status === "no-show");
    const lost = noShows.reduce((n, b) => n + svcById[b.serviceId].price, 0);
    return {
      weeks,
      bySvc,
      util,
      revenue4: done4.reduce((n, b) => n + svcById[b.serviceId].price, 0),
      noShowRate: kept.length ? (noShows.length / kept.length) * 100 : 0,
      noShows: noShows.length,
      lost,
      cancelled: last4.length - kept.length,
    };
  }, [bookings, today]);

  const max = Math.max(...data.weeks.map((w) => w.total), 1);
  const ceil = Math.ceil(max / 500) * 500;
  const maxSvc = Math.max(...data.bySvc.map((x) => x.total), 1);

  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight">Reports</h1>
      <p className="text-sm text-[#4b5563]">Last four weeks unless it says otherwise. Revenue counts finished appointments only.</p>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-[#e3e6ea] bg-white px-4 py-3">
          <p className="text-xs font-medium text-[#4b5563]">Revenue</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{money(data.revenue4)}</p>
        </div>
        <div className="rounded-xl border border-[#e3e6ea] bg-white px-4 py-3">
          <p className="text-xs font-medium text-[#4b5563]">No-show rate</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{data.noShowRate.toFixed(1)}%</p>
          <p className="text-xs text-[#4b5563]">{data.noShows} missed</p>
        </div>
        <div className="rounded-xl border border-[#e3e6ea] bg-white px-4 py-3">
          <p className="text-xs font-medium text-[#4b5563]">Lost to no-shows</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{money(data.lost)}</p>
        </div>
        <div className="rounded-xl border border-[#e3e6ea] bg-white px-4 py-3">
          <p className="text-xs font-medium text-[#4b5563]">Cancelled</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{data.cancelled}</p>
        </div>
      </div>

      <section className="mt-6 rounded-xl border border-[#e3e6ea] bg-white p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Weekly revenue, last 8 weeks</h2>
          <p className="text-sm tabular-nums text-[#4b5563]" aria-live="polite">
            {hover !== null
              ? `Week of ${parseYmd(data.weeks[hover].start).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}: ${money(data.weeks[hover].total)} from ${data.weeks[hover].count} appointments`
              : "Hover or tap a bar for details"}
          </p>
        </div>
        <div
          role="img"
          aria-label={`Weekly revenue for the last 8 weeks, from ${money(data.weeks[0].total)} to ${money(data.weeks[7].total)}. The last bar is this week.`}
          className="mt-4 flex gap-2"
        >
          <div aria-hidden className="relative h-52 w-14 shrink-0 text-right text-[11px] tabular-nums text-[#4b5563]">
            {[1, 0.5, 0].map((f) => (
              <span key={f} className="absolute right-0 -translate-y-1/2" style={{ top: `${(1 - f) * 100}%` }}>
                {money(ceil * f)}
              </span>
            ))}
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative h-52">
              {[0, 0.5, 1].map((f) => (
                <div key={f} aria-hidden className="absolute inset-x-0 border-t border-[#eef0f2]" style={{ top: `${f * 100}%` }} />
              ))}
              <div className="absolute inset-0 flex items-end gap-[3%] px-[1%]">
                {data.weeks.map((w, i) => {
                  const current = i === data.weeks.length - 1;
                  return (
                    <button
                      key={w.start}
                      type="button"
                      aria-hidden
                      tabIndex={-1}
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                      onClick={() => setHover(i)}
                      className="relative h-full flex-1"
                    >
                      <span
                        className="absolute inset-x-0 bottom-0 rounded-t transition-colors"
                        style={{
                          height: `${(w.total / ceil) * 100}%`,
                          background: current ? "#99d5cd" : hover === i ? "#115e59" : "#0f766e",
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            <div aria-hidden className="mt-2 flex gap-[3%] px-[1%] text-center text-[11px] text-[#4b5563]">
              {data.weeks.map((w, i) => (
                <span key={w.start} className="flex-1 whitespace-nowrap">
                  <span className="hidden sm:inline">
                    {i === data.weeks.length - 1 ? "This wk" : parseYmd(w.start).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                  </span>
                  <span className="sm:hidden">
                    {i === data.weeks.length - 1 ? "Now" : parseYmd(w.start).toLocaleDateString("en-GB", { day: "numeric", month: "numeric" })}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-[#e3e6ea] bg-white p-5">
          <h2 className="font-semibold">Revenue by service</h2>
          <ul className="mt-4 space-y-3">
            {data.bySvc.map(({ s, total, n }) => (
              <li key={s.id}>
                <div className="flex justify-between text-sm">
                  <span>
                    {s.name} <span className="text-[#4b5563]">· {n}</span>
                  </span>
                  <span className="tabular-nums">{money(total)}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-[#f1f3f5]">
                  <div className="h-2 rounded-full bg-[#0f766e]" style={{ width: `${(total / maxSvc) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="rounded-xl border border-[#e3e6ea] bg-white p-5">
          <h2 className="font-semibold">How full each diary was</h2>
          <p className="text-sm text-[#4b5563]">Booked time against opening hours.</p>
          <ul className="mt-4 space-y-3">
            {data.util.map(({ s, pct }) => (
              <li key={s.id}>
                <div className="flex justify-between text-sm">
                  <span>{s.name}</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-[#f1f3f5]">
                  <div className="h-2 rounded-full" style={{ width: `${Math.min(pct, 100)}%`, background: s.tone }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
