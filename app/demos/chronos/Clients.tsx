"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Booking, Client, hhmm, money, parseYmd, staffById, svcById } from "./data";
import { StatusPill } from "./Schedule";

type Row = {
  c: Client;
  visits: number;
  last?: string;
  next?: Booking;
  spent: number;
  noShows: number;
};
type Key = "name" | "visits" | "last" | "next" | "spent" | "noShows";

const short = (d: string) => parseYmd(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });

export default function Clients({ clients, bookings, today }: { clients: Client[]; bookings: Booking[]; today: string }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<{ key: Key; dir: 1 | -1 }>({ key: "last", dir: -1 });
  const [open, setOpen] = useState<string | null>(null);

  const rows = useMemo<Row[]>(() => {
    return clients.map((c) => {
      const mine = bookings.filter((b) => b.clientId === c.id);
      const done = mine.filter((b) => b.status === "done");
      const upcoming = mine
        .filter((b) => b.date >= today && (b.status === "booked" || b.status === "arrived"))
        .sort((a, b) => (a.date === b.date ? a.start - b.start : a.date < b.date ? -1 : 1));
      const lastDone = done.map((b) => b.date).sort().pop();
      return {
        c,
        visits: done.length,
        last: lastDone,
        next: upcoming[0],
        spent: done.reduce((n, b) => n + svcById[b.serviceId].price, 0),
        noShows: mine.filter((b) => b.status === "no-show").length,
      };
    });
  }, [clients, bookings, today]);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = term ? rows.filter((r) => r.c.name.toLowerCase().includes(term) || r.c.phone.replace(/\s/g, "").includes(term.replace(/\s/g, ""))) : rows;
    const val = (r: Row): string | number => {
      switch (sort.key) {
        case "name":
          return r.c.name;
        case "visits":
          return r.visits;
        case "last":
          return r.last ?? "";
        case "next":
          return r.next ? r.next.date + String(r.next.start).padStart(4, "0") : "9";
        case "spent":
          return r.spent;
        case "noShows":
          return r.noShows;
      }
    };
    return [...list].sort((a, b) => {
      const x = val(a);
      const y = val(b);
      return (x < y ? -1 : x > y ? 1 : 0) * sort.dir;
    });
  }, [rows, q, sort]);

  const head = (key: Key, label: string, right = false) => {
    const active = sort.key === key;
    return (
      <th scope="col" aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"} className={`px-4 py-2.5 font-medium ${right ? "text-right" : "text-left"}`}>
        <button
          onClick={() => setSort((s) => ({ key, dir: s.key === key ? ((s.dir * -1) as 1 | -1) : key === "name" || key === "next" ? 1 : -1 }))}
          className="inline-flex items-center gap-1 hover:text-[#14181f]"
        >
          {label}
          <span aria-hidden className={active ? "" : "opacity-0"}>
            {sort.dir === 1 ? "↑" : "↓"}
          </span>
        </button>
      </th>
    );
  };

  const openRow = rows.find((r) => r.c.id === open);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Patients</h1>
          <p className="text-sm text-[#4b5563]">{clients.length} on the books</p>
        </div>
        <label className="w-full sm:w-72">
          <span className="sr-only">Search patients</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or phone"
            className="w-full rounded-md border border-[#d1d5db] bg-white px-3 py-2 text-sm outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20"
          />
        </label>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-[#e3e6ea] bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-[#e3e6ea] text-[#4b5563]">
            <tr>
              {head("name", "Name")}
              {head("visits", "Visits", true)}
              {head("last", "Last visit")}
              {head("next", "Next booking")}
              {head("spent", "Spent", true)}
              {head("noShows", "No-shows", true)}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => (
              <tr key={r.c.id} className="border-b border-[#f1f3f5] last:border-0 hover:bg-[#f9fafb]">
                <td className="px-4 py-2.5">
                  <button onClick={() => setOpen(r.c.id)} className="font-medium text-[#14181f] hover:underline">
                    {r.c.name}
                  </button>
                  {r.c.note && <span className="ml-2 rounded bg-[#fffbeb] px-1.5 py-0.5 text-[11px] text-[#78350f]">note</span>}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">{r.visits}</td>
                <td className="px-4 py-2.5 text-[#374151]">{r.last ? short(r.last) : "None yet"}</td>
                <td className="px-4 py-2.5 text-[#374151]">
                  {r.next ? `${short(r.next.date)}, ${hhmm(r.next.start)}` : <span className="text-[#6b7280]">Nothing booked</span>}
                </td>
                <td className="px-4 py-2.5 text-right tabular-nums">{money(r.spent)}</td>
                <td className={`px-4 py-2.5 text-right tabular-nums ${r.noShows >= 2 ? "font-semibold text-[#b91c1c]" : ""}`}>{r.noShows}</td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-[#4b5563]">
                  No patient matches “{q}”.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {openRow && <Drawer row={openRow} bookings={bookings} onClose={() => setOpen(null)} />}
    </div>
  );
}

function Drawer({ row, bookings, onClose }: { row: Row; bookings: Booking[]; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  const history = bookings
    .filter((b) => b.clientId === row.c.id)
    .sort((a, b) => (a.date === b.date ? b.start - a.start : a.date < b.date ? 1 : -1));
  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-black/30" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="patient-name"
        onClick={(e) => e.stopPropagation()}
        className="h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-xl outline-none"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="patient-name" className="text-xl font-semibold">
              {row.c.name}
            </h2>
            <p className="text-sm text-[#4b5563]">
              {row.c.phone} · patient since {parseYmd(row.c.since).toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
            </p>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-md px-2 py-1 text-[#4b5563] hover:bg-[#f1f3f5]">
            ✕
          </button>
        </div>
        {row.c.note && <p className="mt-4 rounded-lg bg-[#fffbeb] px-3 py-2 text-sm text-[#78350f]">{row.c.note}</p>}
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-[#f4f5f7] py-2">
            <p className="text-lg font-semibold tabular-nums">{row.visits}</p>
            <p className="text-xs text-[#4b5563]">visits</p>
          </div>
          <div className="rounded-lg bg-[#f4f5f7] py-2">
            <p className="text-lg font-semibold tabular-nums">{money(row.spent)}</p>
            <p className="text-xs text-[#4b5563]">spent</p>
          </div>
          <div className="rounded-lg bg-[#f4f5f7] py-2">
            <p className="text-lg font-semibold tabular-nums">{row.noShows}</p>
            <p className="text-xs text-[#4b5563]">no-shows</p>
          </div>
        </div>
        <h3 className="mt-6 text-sm font-semibold">Bookings</h3>
        <ul className="mt-2 divide-y divide-[#f1f3f5]">
          {history.map((b) => (
            <li key={b.id} className="flex items-center justify-between gap-3 py-2 text-sm">
              <span>
                <span className="font-medium">
                  {parseYmd(b.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}, {hhmm(b.start)}
                </span>
                <span className="block text-[#4b5563]">
                  {svcById[b.serviceId].name} with {staffById[b.staffId].name.split(" ")[0]}
                </span>
              </span>
              <StatusPill s={b.status} />
            </li>
          ))}
          {history.length === 0 && <li className="py-2 text-sm text-[#4b5563]">No bookings yet.</li>}
        </ul>
      </div>
    </div>
  );
}
