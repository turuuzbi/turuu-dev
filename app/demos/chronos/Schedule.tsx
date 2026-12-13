"use client";

import { useEffect, useRef, useState } from "react";
import { Booking, Client, OPEN, CLOSE, Status, addDays, hhmm, money, parseYmd, staff, staffById, svcById } from "./data";

const PX = 1.3; // pixels per minute

export const statusLabel: Record<Status, string> = {
  booked: "Booked",
  arrived: "Checked in",
  done: "Done",
  "no-show": "No-show",
  cancelled: "Cancelled",
};

export function StatusPill({ s }: { s: Status }) {
  const cls: Record<Status, string> = {
    booked: "bg-[#eef2ff] text-[#3730a3]",
    arrived: "bg-[#dcfce7] text-[#166534]",
    done: "bg-[#f1f3f5] text-[#374151]",
    "no-show": "bg-[#fee2e2] text-[#991b1b]",
    cancelled: "bg-[#f1f3f5] text-[#4b5563] line-through",
  };
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${cls[s]}`}>{statusLabel[s]}</span>;
}

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-[#e3e6ea] bg-white px-4 py-3">
      <p className="text-xs font-medium text-[#4b5563]">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight">{value}</p>
      {sub && <p className="mt-0.5 text-xs text-[#4b5563]">{sub}</p>}
    </div>
  );
}

export default function Schedule({
  day,
  setDay,
  today,
  now,
  bookings,
  clientsById,
  update,
  onNew,
}: {
  day: string;
  setDay: (d: string) => void;
  today: string;
  now: number;
  bookings: Booking[];
  clientsById: Record<string, Client>;
  update: (id: string, patch: Partial<Booking>) => void;
  onNew: () => void;
}) {
  const [sel, setSel] = useState<string | null>(null);
  const panel = useRef<HTMLElement>(null);
  // On narrow screens the details panel sits under the grid, so bring it into view.
  useEffect(() => {
    if (sel && window.innerWidth < 1024) panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [sel]);
  const date = parseYmd(day);
  const dow = date.getDay();
  const close = dow === 6 ? 13 * 60 : CLOSE;
  const working = dow === 6 ? staff.filter((s) => s.id !== "jo") : staff;

  const ofDay = bookings.filter((b) => b.date === day);
  const live = ofDay.filter((b) => b.status !== "cancelled");
  const cancelled = ofDay.filter((b) => b.status === "cancelled");
  const revenue = live.filter((b) => b.status !== "no-show").reduce((n, b) => n + svcById[b.serviceId].price, 0);
  const bookedMins = live.reduce((n, b) => n + svcById[b.serviceId].mins, 0);
  const openMins = dow === 0 ? 0 : working.length * (close - OPEN);
  const done = live.filter((b) => b.status === "done").length;
  const noShows = live.filter((b) => b.status === "no-show").length;

  const selected = sel ? bookings.find((b) => b.id === sel) : undefined;
  const hours: number[] = [];
  for (let h = OPEN; h <= close; h += 60) hours.push(h);

  const label = date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  const rel = day === today ? "Today" : day === addDays(today, 1) ? "Tomorrow" : day === addDays(today, -1) ? "Yesterday" : "";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1">
          <button
            aria-label="Previous day"
            onClick={() => {
              setDay(addDays(day, -1));
              setSel(null);
            }}
            className="rounded-md border border-[#d1d5db] bg-white px-2.5 py-1.5 text-sm hover:bg-[#f9fafb]"
          >
            ←
          </button>
          <button
            onClick={() => {
              setDay(today);
              setSel(null);
            }}
            disabled={day === today}
            className="rounded-md border border-[#d1d5db] bg-white px-3 py-1.5 text-sm hover:bg-[#f9fafb] disabled:opacity-50"
          >
            Today
          </button>
          <button
            aria-label="Next day"
            onClick={() => {
              setDay(addDays(day, 1));
              setSel(null);
            }}
            className="rounded-md border border-[#d1d5db] bg-white px-2.5 py-1.5 text-sm hover:bg-[#f9fafb]"
          >
            →
          </button>
        </div>
        <h1 className="text-xl font-semibold tracking-tight">
          {label}
          {rel && <span className="ml-2 text-sm font-normal text-[#4b5563]">{rel}</span>}
        </h1>
      </div>

      {dow === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#d1d5db] bg-white p-10 text-center text-[#4b5563]">
          <p>The clinic is closed on Sundays.</p>
          <button
            onClick={() => setDay(addDays(day, 1))}
            className="mt-3 rounded-md border border-[#d1d5db] bg-white px-3 py-1.5 text-sm font-medium text-[#14181f] hover:bg-[#f9fafb]"
          >
            Go to Monday
          </button>
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat label="Appointments" value={`${live.length}`} sub={day <= today ? `${done} done, ${noShows} no-show` : `${cancelled.length} cancelled`} />
            <Stat label="Booked revenue" value={money(revenue)} sub="no-shows not counted" />
            <Stat label="Diary filled" value={`${Math.round((bookedMins / openMins) * 100)}%`} sub={`${Math.round((openMins - bookedMins) / 60)} free hours across the team`} />
            <Stat label="Team in" value={`${working.length}`} sub={working.map((s) => s.name.split(" ")[0]).join(", ")} />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
            <section aria-label="Day schedule" className="overflow-x-auto rounded-xl border border-[#e3e6ea] bg-white">
              <div className="min-w-[560px]">
                <div className="sticky top-0 grid border-b border-[#e3e6ea]" style={{ gridTemplateColumns: `56px repeat(${working.length}, 1fr)` }}>
                  <div />
                  {working.map((s) => (
                    <div key={s.id} className="border-l border-[#eef0f2] px-3 py-2.5">
                      <p className="flex items-center gap-2 text-sm font-semibold">
                        <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: s.tone }} />
                        {s.name}
                      </p>
                      <p className="text-xs text-[#4b5563]">{s.role}</p>
                    </div>
                  ))}
                </div>
                <div className="relative grid" style={{ gridTemplateColumns: `56px repeat(${working.length}, 1fr)`, height: (close - OPEN) * PX + 12 }}>
                  <div className="relative">
                    {hours.map((h) => (
                      <span key={h} className="absolute right-2 -translate-y-1/2 text-[11px] tabular-nums text-[#4b5563]" style={{ top: (h - OPEN) * PX + 6 }}>
                        {hhmm(h)}
                      </span>
                    ))}
                  </div>
                  {working.map((s) => (
                    <div key={s.id} className="relative border-l border-[#eef0f2]">
                      {hours.map((h) => (
                        <div key={h} className="absolute inset-x-0 border-t border-[#f1f3f5]" style={{ top: (h - OPEN) * PX + 6 }} />
                      ))}
                      {live
                        .filter((b) => b.staffId === s.id)
                        .map((b) => {
                          const svc = svcById[b.serviceId];
                          const c = clientsById[b.clientId];
                          const isSel = sel === b.id;
                          const faded = b.status === "done" || b.status === "no-show";
                          return (
                            <button
                              key={b.id}
                              onClick={() => setSel(b.id)}
                              aria-label={`${hhmm(b.start)} ${c?.name}, ${svc.name}, ${statusLabel[b.status]}`}
                              className={`absolute left-1 right-1 overflow-hidden rounded-md border-l-[3px] px-2 py-1 text-left text-xs transition ${
                                isSel ? "ring-2 ring-[#14181f]" : "hover:brightness-95"
                              }`}
                              style={{
                                top: (b.start - OPEN) * PX + 7,
                                height: svc.mins * PX - 2,
                                background: b.status === "no-show" ? "#fee2e2" : s.soft,
                                borderColor: b.status === "no-show" ? "#dc2626" : s.tone,
                                color: b.status === "no-show" ? "#7f1d1d" : s.text,
                                opacity: faded && !isSel ? 0.75 : 1,
                              }}
                            >
                              <span className="font-semibold">{c?.name}</span>
                              <span className="block truncate">
                                {hhmm(b.start)} · {svc.name}
                                {b.status === "done" && " ✓"}
                                {b.status === "no-show" && " · no-show"}
                                {b.status === "arrived" && " · here"}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  ))}
                  {day === today && now >= OPEN && now <= close && (
                    <div aria-hidden className="pointer-events-none absolute left-[52px] right-0 z-10 flex items-center" style={{ top: (now - OPEN) * PX + 6 }}>
                      <span className="h-2 w-2 -translate-x-1 rounded-full bg-[#dc2626]" />
                      <span className="h-px flex-1 bg-[#dc2626]" />
                    </div>
                  )}
                </div>
              </div>
            </section>

            <aside ref={panel} className="scroll-mt-4 space-y-4">
              {selected ? (
                <Details b={selected} c={clientsById[selected.clientId]} today={today} update={update} onClose={() => setSel(null)} />
              ) : (
                <div className="rounded-xl border border-[#e3e6ea] bg-white p-5 text-sm text-[#4b5563]">
                  <p className="font-medium text-[#14181f]">Pick an appointment</p>
                  <p className="mt-1">Click any booking to check someone in, mark a no-show or cancel it.</p>
                  <button onClick={onNew} className="mt-4 rounded-md border border-[#d1d5db] px-3 py-1.5 text-sm font-medium text-[#14181f] hover:bg-[#f9fafb]">
                    + New booking
                  </button>
                </div>
              )}
              {cancelled.length > 0 && (
                <div className="rounded-xl border border-[#e3e6ea] bg-white p-5">
                  <h2 className="text-sm font-semibold">Cancelled ({cancelled.length})</h2>
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {cancelled.map((b) => (
                      <li key={b.id}>
                        <button onClick={() => setSel(b.id)} className="text-left text-[#374151] hover:underline">
                          {hhmm(b.start)} {clientsById[b.clientId]?.name}, {staffById[b.staffId].name.split(" ")[0]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </>
      )}
    </div>
  );
}

function Details({
  b,
  c,
  today,
  update,
  onClose,
}: {
  b: Booking;
  c: Client;
  today: string;
  update: (id: string, patch: Partial<Booking>) => void;
  onClose: () => void;
}) {
  const future = b.date > today;
  const svc = svcById[b.serviceId];
  const s = staffById[b.staffId];
  const btn = "rounded-md border px-3 py-1.5 text-sm font-medium";
  return (
    <div className="rounded-xl border border-[#e3e6ea] bg-white p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold">{c?.name}</h2>
          <p className="text-sm text-[#4b5563]">{c?.phone}</p>
        </div>
        <button onClick={onClose} aria-label="Close details" className="rounded-md px-2 py-1 text-[#4b5563] hover:bg-[#f1f3f5]">
          ✕
        </button>
      </div>
      <dl className="mt-4 grid grid-cols-[90px_1fr] gap-y-2 text-sm">
        <dt className="text-[#4b5563]">When</dt>
        <dd>
          {parseYmd(b.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}, {hhmm(b.start)} to{" "}
          {hhmm(b.start + svc.mins)}
        </dd>
        <dt className="text-[#4b5563]">Service</dt>
        <dd>
          {svc.name} · {money(svc.price)}
        </dd>
        <dt className="text-[#4b5563]">With</dt>
        <dd>{s.name}</dd>
        <dt className="text-[#4b5563]">Status</dt>
        <dd>
          <StatusPill s={b.status} />
        </dd>
      </dl>
      {c?.note && <p className="mt-4 rounded-lg bg-[#fffbeb] px-3 py-2 text-sm text-[#78350f]">{c.note}</p>}
      <div className="mt-5 flex flex-wrap gap-2">
        {b.status === "booked" && (
          <>
            {!future && (
              <>
                <button className={`${btn} border-[#0f766e] bg-[#0f766e] text-white hover:bg-[#115e59]`} onClick={() => update(b.id, { status: "arrived" })}>
                  Check in
                </button>
                <button className={`${btn} border-[#d1d5db] hover:bg-[#f9fafb]`} onClick={() => update(b.id, { status: "no-show" })}>
                  No-show
                </button>
              </>
            )}
            <button className={`${btn} border-[#d1d5db] text-[#991b1b] hover:bg-[#fef2f2]`} onClick={() => update(b.id, { status: "cancelled" })}>
              Cancel
            </button>
          </>
        )}
        {b.status === "arrived" && (
          <button className={`${btn} border-[#0f766e] bg-[#0f766e] text-white hover:bg-[#115e59]`} onClick={() => update(b.id, { status: "done" })}>
            Mark as done
          </button>
        )}
        {(b.status === "done" || b.status === "no-show" || b.status === "cancelled") && (
          <button className={`${btn} border-[#d1d5db] hover:bg-[#f9fafb]`} onClick={() => update(b.id, { status: "booked" })}>
            {b.status === "cancelled" ? "Restore booking" : "Undo"}
          </button>
        )}
      </div>
    </div>
  );
}
