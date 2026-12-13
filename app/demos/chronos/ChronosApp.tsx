"use client";

import { useEffect, useMemo, useState } from "react";
import { Booking, Client, makeData, ymd, parseYmd, addDays, staffById, svcById, hhmm } from "./data";
import Schedule from "./Schedule";
import Clients from "./Clients";
import Reports from "./Reports";
import NewBooking from "./NewBooking";

const KEY = "chronos-demo-v1";
const SESSION = "chronos-demo-signed-in";

type Store = { day: string; clients: Client[]; bookings: Booking[] };
type View = "schedule" | "clients" | "reports";

function nowMinutes() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function fresh(): Store {
  const day = ymd(new Date());
  return { day, ...makeData(day, nowMinutes()) };
}

// On a Sunday the clinic is shut, so open on Monday instead of an empty day.
function firstDay(today: string) {
  return parseYmd(today).getDay() === 0 ? addDays(today, 1) : today;
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as Store;
      if (s.day === ymd(new Date())) return s;
    }
  } catch {}
  return fresh();
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2 text-[15px] font-semibold tracking-tight ${light ? "text-white" : "text-[#14181f]"}`}>
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6">
        <rect width="24" height="24" rx="6" fill="#0f766e" />
        <circle cx="12" cy="12" r="6.5" fill="none" stroke="#fff" strokeWidth="2" />
        <path d="M12 8.5V12l2.5 1.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
      Chronos
    </span>
  );
}

function Login({ onIn }: { onIn: () => void }) {
  return (
    <main className="flex min-h-[calc(100vh-36px)] items-center justify-center bg-[#f4f5f7] px-4 py-12">
      <div className="w-full max-w-sm">
        <Logo />
        <h1 className="mt-8 text-2xl font-semibold tracking-tight text-[#14181f]">Sign in to your clinic</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
          This is a demo with made-up patients and bookings. Nothing you do here leaves your browser.
        </p>
        <form
          className="mt-8 rounded-xl border border-[#e3e6ea] bg-white p-6 shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            onIn();
          }}
        >
          <label htmlFor="email" className="block text-sm font-medium text-[#14181f]">
            Email
          </label>
          <input
            id="email"
            type="email"
            readOnly
            value="owner@hollisstreetphysio.demo"
            className="mt-1.5 w-full rounded-lg border border-[#d1d5db] bg-[#f9fafb] px-3 py-2 text-sm text-[#374151]"
          />
          <p className="mt-3 text-xs text-[#4b5563]">The demo account has no password.</p>
          <button
            type="submit"
            className="mt-5 w-full rounded-lg bg-[#0f766e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#115e59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
          >
            Sign in as the demo owner
          </button>
        </form>
        <p className="mt-6 text-center text-xs text-[#4b5563]">
          Hollis Street Physio is made up. So is everyone in it.
        </p>
      </div>
    </main>
  );
}

export default function ChronosApp() {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [store, setStore] = useState<Store | null>(null);
  const [view, setView] = useState<View>("schedule");
  const [day, setDay] = useState("");
  const [now, setNow] = useState(0);
  const [booking, setBooking] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const s = load();
    setStore(s);
    setDay(firstDay(s.day));
    setNow(nowMinutes());
    setSignedIn(sessionStorage.getItem(SESSION) === "1");
    setReady(true);
    const t = setInterval(() => setNow(nowMinutes()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (store) localStorage.setItem(KEY, JSON.stringify(store));
  }, [store]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const today = store?.day ?? "";
  const clientsById = useMemo(
    () => Object.fromEntries((store?.clients ?? []).map((c) => [c.id, c])),
    [store?.clients],
  );

  if (!ready || !signedIn || !store) {
    return (
      <Login
        onIn={() => {
          sessionStorage.setItem(SESSION, "1");
          setSignedIn(true);
        }}
      />
    );
  }

  const update = (id: string, patch: Partial<Booking>) =>
    setStore((s) => s && { ...s, bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...patch } : b)) });

  const nav: { id: View; label: string }[] = [
    { id: "schedule", label: "Schedule" },
    { id: "clients", label: "Patients" },
    { id: "reports", label: "Reports" },
  ];

  return (
    <div className="min-h-[calc(100vh-36px)] bg-[#f4f5f7] text-[#14181f]">
      <header className="border-b border-[#e3e6ea] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6">
          <Logo />
          <span className="hidden text-sm text-[#4b5563] md:inline">Hollis Street Physio · Leeds</span>
          <nav aria-label="Main" className="order-3 flex w-full gap-1 md:order-none md:ml-4 md:w-auto">
            {nav.map((n) => (
              <button
                key={n.id}
                onClick={() => setView(n.id)}
                aria-current={view === n.id ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  view === n.id ? "bg-[#14181f] text-white" : "text-[#374151] hover:bg-[#f1f3f5]"
                }`}
              >
                {n.label}
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setBooking(true)}
              className="rounded-md bg-[#0f766e] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#115e59]"
            >
              + New booking
            </button>
            <details className="relative">
              <summary className="cursor-pointer list-none rounded-md px-2 py-1.5 text-sm text-[#374151] hover:bg-[#f1f3f5]">
                <span aria-hidden className="mr-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#e6f4f2] text-xs font-semibold text-[#115e59]">
                  HS
                </span>
                <span className="sr-only">Account menu</span>
              </summary>
              <div className="absolute right-0 z-30 mt-1 w-56 rounded-lg border border-[#e3e6ea] bg-white p-1 text-sm shadow-lg">
                <p className="px-3 py-2 text-xs text-[#4b5563]">owner@hollisstreetphysio.demo</p>
                <button
                  className="w-full rounded-md px-3 py-2 text-left hover:bg-[#f1f3f5]"
                  onClick={() => {
                    const s = fresh();
                    setStore(s);
                    setDay(firstDay(s.day));
                    setToast("Demo data reset.");
                  }}
                >
                  Reset demo data
                </button>
                <button
                  className="w-full rounded-md px-3 py-2 text-left hover:bg-[#f1f3f5]"
                  onClick={() => {
                    sessionStorage.removeItem(SESSION);
                    setSignedIn(false);
                  }}
                >
                  Sign out
                </button>
              </div>
            </details>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {view === "schedule" && (
          <Schedule
            day={day}
            setDay={setDay}
            today={today}
            now={now}
            bookings={store.bookings}
            clientsById={clientsById}
            update={update}
            onNew={() => setBooking(true)}
          />
        )}
        {view === "clients" && <Clients clients={store.clients} bookings={store.bookings} today={today} />}
        {view === "reports" && <Reports bookings={store.bookings} today={today} />}
      </main>

      {booking && (
        <NewBooking
          today={today}
          now={now}
          defaultDay={day < today ? today : day}
          clients={store.clients}
          bookings={store.bookings}
          onClose={() => setBooking(false)}
          onSave={(b, newClient) => {
            setStore((s) =>
              s && {
                ...s,
                clients: newClient ? [...s.clients, newClient] : s.clients,
                bookings: [...s.bookings, b],
              },
            );
            setBooking(false);
            setView("schedule");
            setDay(b.date);
            const who = newClient?.name ?? clientsById[b.clientId]?.name;
            const d = parseYmd(b.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
            setToast(
              `Booked ${who} for ${svcById[b.serviceId].name.toLowerCase()} with ${staffById[b.staffId].name.split(" ")[0]}, ${d} at ${hhmm(b.start)}.`,
            );
          }}
        />
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-4 flex justify-center px-4">
        {toast && (
          <p className="pointer-events-auto rounded-lg bg-[#14181f] px-4 py-2.5 text-sm text-white shadow-lg">{toast}</p>
        )}
      </div>
    </div>
  );
}
