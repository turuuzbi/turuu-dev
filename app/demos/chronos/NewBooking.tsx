"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Booking, Client, CLOSE, OPEN, canDo, hhmm, money, overlaps, parseYmd, services, staff, svcById } from "./data";

const field = "w-full rounded-md border border-[#d1d5db] bg-white px-3 py-2 text-sm outline-none focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20";

export default function NewBooking({
  today,
  now,
  defaultDay,
  clients,
  bookings,
  onClose,
  onSave,
}: {
  today: string;
  now: number;
  defaultDay: string;
  clients: Client[];
  bookings: Booking[];
  onClose: () => void;
  onSave: (b: Booking, newClient?: Client) => void;
}) {
  const sorted = useMemo(() => [...clients].sort((a, b) => a.name.localeCompare(b.name)), [clients]);
  const [clientId, setClientId] = useState(sorted[0]?.id ?? "new");
  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [serviceId, setServiceId] = useState("follow");
  const [date, setDate] = useState(defaultDay);
  const [staffId, setStaffId] = useState("amira");
  const [time, setTime] = useState<number | "">("");
  const [error, setError] = useState("");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.querySelector<HTMLElement>("select, input")?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);

  const svc = svcById[serviceId];
  const who = staff.filter((s) => canDo[s.id].includes(serviceId));
  const effStaff = who.some((s) => s.id === staffId) ? staffId : who[0].id;

  const dow = date ? parseYmd(date).getDay() : 0;
  const slots = useMemo(() => {
    if (!date || date < today || dow === 0) return [];
    if (dow === 6 && effStaff === "jo") return [];
    const close = dow === 6 ? 13 * 60 : CLOSE;
    const theirs = bookings.filter((b) => b.date === date && b.staffId === effStaff);
    const out: number[] = [];
    for (let t = OPEN; t + svc.mins <= close; t += 15) {
      if (date === today && t <= now) continue;
      if (theirs.some((b) => overlaps(b, t, svc.mins))) continue;
      out.push(t);
    }
    return out;
  }, [date, today, dow, effStaff, bookings, svc.mins, now]);

  const effTime = time !== "" && slots.includes(time) ? time : slots[0];

  let why = "";
  if (!date) why = "Pick a date.";
  else if (date < today) why = "That date has passed.";
  else if (dow === 0) why = "The clinic is closed on Sundays.";
  else if (dow === 6 && effStaff === "jo") why = "Jo doesn't work Saturdays.";
  else if (slots.length === 0) why = "No free slots that day. Try another day or another person.";

  function save(e: React.FormEvent) {
    e.preventDefault();
    if (clientId === "new" && newName.trim().length < 2) {
      setError("Add the new patient's name.");
      return;
    }
    if (effTime === undefined) {
      setError(why || "Pick a time.");
      return;
    }
    let nc: Client | undefined;
    if (clientId === "new") {
      nc = { id: `nc${Date.now()}`, name: newName.trim(), phone: newPhone.trim() || "No number yet", since: today };
    }
    onSave(
      { id: `n${Date.now()}`, clientId: nc ? nc.id : clientId, staffId: effStaff, serviceId, date, start: effTime, status: "booked" },
      nc,
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onClick={onClose}>
      <div
        ref={box}
        role="dialog"
        aria-modal="true"
        aria-labelledby="nb-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-white p-6 shadow-xl sm:rounded-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 id="nb-title" className="text-lg font-semibold">
            New booking
          </h2>
          <button onClick={onClose} aria-label="Close" className="rounded-md px-2 py-1 text-[#4b5563] hover:bg-[#f1f3f5]">
            ✕
          </button>
        </div>
        <form onSubmit={save} className="mt-5 space-y-4">
          <div>
            <label htmlFor="nb-client" className="mb-1 block text-sm font-medium">
              Patient
            </label>
            <select id="nb-client" className={field} value={clientId} onChange={(e) => setClientId(e.target.value)}>
              <option value="new">+ New patient</option>
              {sorted.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          {clientId === "new" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="nb-name" className="mb-1 block text-sm font-medium">
                  Name
                </label>
                <input id="nb-name" className={field} value={newName} onChange={(e) => setNewName(e.target.value)} autoComplete="off" />
              </div>
              <div>
                <label htmlFor="nb-phone" className="mb-1 block text-sm font-medium">
                  Mobile <span className="font-normal text-[#4b5563]">(optional)</span>
                </label>
                <input id="nb-phone" className={field} value={newPhone} onChange={(e) => setNewPhone(e.target.value)} inputMode="tel" autoComplete="off" />
              </div>
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="nb-service" className="mb-1 block text-sm font-medium">
                Service
              </label>
              <select id="nb-service" className={field} value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} · {s.mins} min · {money(s.price)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="nb-staff" className="mb-1 block text-sm font-medium">
                With
              </label>
              <select id="nb-staff" className={field} value={effStaff} onChange={(e) => setStaffId(e.target.value)}>
                {who.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="nb-date" className="mb-1 block text-sm font-medium">
                Date
              </label>
              <input id="nb-date" type="date" min={today} className={field} value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label htmlFor="nb-time" className="mb-1 block text-sm font-medium">
                Time
              </label>
              <select
                id="nb-time"
                className={field}
                value={effTime ?? ""}
                disabled={slots.length === 0}
                onChange={(e) => setTime(Number(e.target.value))}
              >
                {slots.length === 0 && <option value="">No free times</option>}
                {slots.map((t) => (
                  <option key={t} value={t}>
                    {hhmm(t)} to {hhmm(t + svc.mins)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {why && <p className="text-sm text-[#92400e]">{why}</p>}
          {error && (
            <p role="alert" className="text-sm text-[#b91c1c]">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="rounded-md border border-[#d1d5db] px-4 py-2 text-sm font-medium hover:bg-[#f9fafb]">
              Cancel
            </button>
            <button type="submit" disabled={slots.length === 0} className="rounded-md bg-[#0f766e] px-4 py-2 text-sm font-medium text-white hover:bg-[#115e59] disabled:opacity-50">
              Book it
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
