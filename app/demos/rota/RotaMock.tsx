"use client";

import { useState } from "react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type Kind = "open" | "close" | "mid" | "off" | "swap" | "new";
type Cell = { t: string; kind: Kind };

const o = (t: string): Cell => ({ t, kind: "open" });
const m = (t: string): Cell => ({ t, kind: "mid" });
const c = (t: string): Cell => ({ t, kind: "close" });
const off: Cell = { t: "Off", kind: "off" };

function buildTeam(approved: boolean) {
  return [
    { name: "Sarah", role: "Manager", week: [o("7–3"), o("7–3"), off, o("7–3"), o("7–3"), m("8–4"), off] },
    {
      name: "Tom",
      role: "Barista",
      week: [c("11–7"), off, o("7–3"), c("11–7"), off, approved ? off : { t: "7–3", kind: "swap" as Kind }, m("8–4")],
    },
    {
      name: "Priya",
      role: "Barista",
      week: [off, c("11–7"), c("11–7"), off, c("11–7"), approved ? { t: "7–3", kind: "new" as Kind } : off, c("11–7")],
    },
    { name: "Jake", role: "Kitchen", week: [m("8–4"), m("8–4"), m("8–4"), off, m("8–4"), c("11–7"), off] },
  ];
}

const cellStyle: Record<Kind, string> = {
  open: "bg-[#fde7b0] text-[#5a4210]",
  mid: "bg-[#d9eadf] text-[#1f3d30]",
  close: "bg-[#dbe3f5] text-[#25335a]",
  off: "bg-transparent text-[#5f6661]",
  swap: "bg-[#fbd9cc] text-[#8a2c12] ring-2 ring-[#e4572e] ring-offset-1",
  new: "bg-[#fde7b0] text-[#5a4210] ring-2 ring-[#1f5c46] ring-offset-1",
};

export default function RotaMock() {
  const [approved, setApproved] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const team = buildTeam(approved);

  return (
    <div className="relative min-w-0 pb-16 sm:pb-0">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(31,60,48,0.45)] ring-1 ring-black/10">
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-3.5">
          <div>
            <p className="text-sm font-semibold text-[#1b2620]">The Corner Café</p>
            <p className="text-xs text-[#5f6661]">Week of 12 Jan</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#5f6661]">Wages this week</p>
            <p className="text-sm font-semibold text-[#1f5c46]">$2,184 of $2,400</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-1.5 p-2.5 text-center text-xs">
            <caption className="sr-only">Staff rota for the week</caption>
            <thead>
              <tr>
                <th scope="col" className="w-24 text-left font-medium text-[#5f6661]">
                  <span className="sr-only">Staff</span>
                </th>
                {days.map((d) => (
                  <th key={d} scope="col" className="pb-1 font-medium text-[#5f6661]">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {team.map((p) => (
                <tr key={p.name}>
                  <th scope="row" className="text-left font-normal">
                    <span className="block text-[13px] font-semibold text-[#1b2620]">{p.name}</span>
                    <span className="block text-[11px] text-[#5f6661]">{p.role}</span>
                  </th>
                  {p.week.map((cell, i) => (
                    <td key={i} className={`rounded-lg py-2.5 font-medium transition-colors duration-300 ${cellStyle[cell.kind]}`}>
                      {cell.kind === "swap" ? "Swap?" : cell.t}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {!dismissed && (
        <div
          aria-live="polite"
          className="absolute -bottom-2 right-2 w-64 rounded-2xl bg-[#1b2620] p-4 text-white shadow-xl sm:-bottom-28 sm:-right-6"
        >
          {approved ? (
            <>
              <p className="text-[11px] uppercase tracking-wider text-[#f6d58e]">Done</p>
              <p className="mt-1 text-sm">
                Priya has Saturday now. Both got a text.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setApproved(false)}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20"
                >
                  Undo
                </button>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  className="rounded-lg px-3 py-1.5 text-xs text-white/80 hover:text-white"
                >
                  Close
                </button>
              </div>
            </>
          ) : (
            <>
              <p className="text-[11px] uppercase tracking-wider text-white/70">Swap request</p>
              <p className="mt-1 text-sm">
                <strong>Tom</strong> can&apos;t do Saturday 7–3. <strong>Priya</strong> offered to take it.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setApproved(true)}
                  className="rounded-lg bg-[#f6d58e] px-3 py-1.5 text-xs font-semibold text-[#1b2620] hover:bg-[#f9e1ab]"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => setDismissed(true)}
                  className="rounded-lg bg-white/10 px-3 py-1.5 text-xs hover:bg-white/20"
                >
                  Not yet
                </button>
              </div>
              <p className="mt-3 text-[11px] text-white/70">Go on, press Approve.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
