export type Staff = { id: string; name: string; role: string; tone: string; soft: string; text: string };
export type Service = { id: string; name: string; mins: number; price: number };
export type Client = { id: string; name: string; phone: string; since: string; note?: string };
export type Status = "booked" | "arrived" | "done" | "no-show" | "cancelled";
export type Booking = {
  id: string;
  clientId: string;
  staffId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD, local
  start: number; // minutes from midnight
  status: Status;
};

export const OPEN = 9 * 60;
export const CLOSE = 18 * 60;

export const staff: Staff[] = [
  { id: "amira", name: "Amira Shah", role: "Physiotherapist", tone: "#0f766e", soft: "#ccfbf1", text: "#134e4a" },
  { id: "tom", name: "Tom Reilly", role: "Sports massage", tone: "#6d28d9", soft: "#ede9fe", text: "#4c1d95" },
  { id: "jo", name: "Jo Mensah", role: "Physiotherapist", tone: "#b45309", soft: "#fef3c7", text: "#78350f" },
];

export const services: Service[] = [
  { id: "assess", name: "Initial assessment", mins: 60, price: 65 },
  { id: "follow", name: "Follow-up", mins: 30, price: 45 },
  { id: "massage", name: "Sports massage", mins: 45, price: 50 },
  { id: "pilates", name: "1:1 Pilates", mins: 45, price: 40 },
];

export const canDo: Record<string, string[]> = {
  amira: ["assess", "follow", "pilates"],
  tom: ["massage"],
  jo: ["assess", "follow", "follow", "pilates"],
};

const first = ["Hannah", "Oliver", "Priya", "James", "Chloe", "Daniel", "Grace", "Liam", "Sophie", "Ethan", "Aisha", "Noah", "Ella", "Ryan", "Mia", "Callum", "Zara", "Luke", "Freya", "Adam", "Isla", "Ben", "Leah", "Sam", "Ruby", "Kieran", "Niamh", "Josh", "Amelia", "Harry", "Imogen", "Marcus", "Fatima", "Owen", "Lucy", "Rhys", "Maya", "Toby", "Erin", "Jack"];
const last = ["Walker", "Patel", "Hughes", "O'Brien", "Clarke", "Khan", "Turner", "Wood", "Bennett", "Hall", "Ward", "Price", "Murphy", "Lewis", "Ahmed", "Barnes", "Kelly", "Fox", "Doyle", "Begum"];

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function ymd(d: Date) {
  const m = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

export function parseYmd(s: string) {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(s: string, n: number) {
  const d = parseYmd(s);
  d.setDate(d.getDate() + n);
  return ymd(d);
}

export function hhmm(mins: number) {
  return `${Math.floor(mins / 60)}:${`${mins % 60}`.padStart(2, "0")}`;
}

export function makeData(today: string, nowMins: number) {
  const r = rng(20261213);
  // 120 patients, so nobody ends up with 30 visits in two months.
  const clients: Client[] = Array.from({ length: 120 }, (_, i) => ({
    id: `c${i}`,
    name: `${first[i % first.length]} ${last[(i * 7 + Math.floor(i / first.length) * 3) % last.length]}`,
    phone: `07${Math.floor(r() * 900 + 100)} ${Math.floor(r() * 900000 + 100000)}`,
    since: addDays(today, -Math.floor(r() * 400 + 60)),
  }));
  clients[2].note = "Left knee, post-op. Prefers mornings.";
  clients[5].note = "Training for the Leeds half marathon in April.";
  clients[11].note = "Pays by card at the desk.";

  const bookings: Booking[] = [];
  let n = 0;
  for (let off = -63; off <= 13; off++) {
    const date = addDays(today, off);
    const dow = parseYmd(date).getDay();
    if (dow === 0) continue; // closed Sundays
    const close = dow === 6 ? 13 * 60 : CLOSE;
    const seen = new Set<string>(); // one appointment per patient per day
    for (const s of staff) {
      if (dow === 6 && s.id === "jo") continue;
      let t = OPEN + (r() < 0.3 ? 30 : 0);
      const fill = off < 0 ? 0.72 : off === 0 ? 0.7 : Math.max(0.15, 0.65 - off * 0.04);
      while (t < close) {
        const pick = canDo[s.id][Math.floor(r() * canDo[s.id].length)];
        const svc = services.find((x) => x.id === pick)!;
        if (t + svc.mins > close) break;
        if (r() < fill) {
          let status: Status = "booked";
          const x = r();
          if (off < 0) {
            status = x < 0.06 ? "no-show" : x < 0.1 ? "cancelled" : "done";
          } else if (off === 0 && t + svc.mins <= nowMins) {
            status = x < 0.06 ? "no-show" : "done";
          } else if (off === 0 && t <= nowMins) {
            status = "arrived";
          } else if (x < 0.03) {
            status = "cancelled";
          }
          let ci = Math.floor(r() * clients.length);
          while (seen.has(clients[ci].id)) ci = (ci + 1) % clients.length;
          seen.add(clients[ci].id);
          bookings.push({
            id: `b${n++}`,
            clientId: clients[ci].id,
            staffId: s.id,
            serviceId: svc.id,
            date,
            start: t,
            status,
          });
          t += svc.mins + (r() < 0.35 ? 15 : 0);
        } else {
          t += 30;
        }
      }
    }
  }
  return { clients, bookings };
}

export const svcById = Object.fromEntries(services.map((s) => [s.id, s]));
export const staffById = Object.fromEntries(staff.map((s) => [s.id, s]));

export function money(n: number) {
  return `£${n.toLocaleString("en-GB")}`;
}

export function overlaps(a: Booking, start: number, mins: number) {
  const s = svcById[a.serviceId];
  return a.status !== "cancelled" && start < a.start + s.mins && a.start < start + mins;
}
