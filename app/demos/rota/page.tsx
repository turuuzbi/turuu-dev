import type { Metadata } from "next";
import WaitlistForm from "./WaitlistForm";

export const metadata: Metadata = {
  title: "Rota: staff schedules for cafés, done in 10 minutes",
  description:
    "Rota builds your café's weekly staff schedule from everyone's availability, handles shift swaps by phone, and shows the wage bill before you post. A concept demo by Turuu.",
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type Cell = { t: string; kind?: "open" | "close" | "mid" | "off" | "swap" };

const team: { name: string; role: string; week: Cell[] }[] = [
  {
    name: "Sarah",
    role: "Manager",
    week: [
      { t: "7–3", kind: "open" },
      { t: "7–3", kind: "open" },
      { t: "Off", kind: "off" },
      { t: "7–3", kind: "open" },
      { t: "7–3", kind: "open" },
      { t: "8–4", kind: "mid" },
      { t: "Off", kind: "off" },
    ],
  },
  {
    name: "Tom",
    role: "Barista",
    week: [
      { t: "11–7", kind: "close" },
      { t: "Off", kind: "off" },
      { t: "7–3", kind: "open" },
      { t: "11–7", kind: "close" },
      { t: "Off", kind: "off" },
      { t: "Swap?", kind: "swap" },
      { t: "8–4", kind: "mid" },
    ],
  },
  {
    name: "Priya",
    role: "Barista",
    week: [
      { t: "Off", kind: "off" },
      { t: "11–7", kind: "close" },
      { t: "11–7", kind: "close" },
      { t: "Off", kind: "off" },
      { t: "11–7", kind: "close" },
      { t: "Off", kind: "off" },
      { t: "11–7", kind: "close" },
    ],
  },
  {
    name: "Jake",
    role: "Kitchen",
    week: [
      { t: "8–4", kind: "mid" },
      { t: "8–4", kind: "mid" },
      { t: "8–4", kind: "mid" },
      { t: "Off", kind: "off" },
      { t: "8–4", kind: "mid" },
      { t: "11–7", kind: "close" },
      { t: "Off", kind: "off" },
    ],
  },
];

const cellStyle: Record<NonNullable<Cell["kind"]>, string> = {
  open: "bg-[#fde7b0] text-[#5a4210]",
  mid: "bg-[#d9eadf] text-[#1f3d30]",
  close: "bg-[#dbe3f5] text-[#25335a]",
  off: "bg-transparent text-[#5f6661]",
  swap: "bg-[#fbd9cc] text-[#8a2c12] ring-2 ring-[#e4572e] ring-offset-1",
};

function RotaMock() {
  return (
    <div className="relative min-w-0 pb-16 sm:pb-0">
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_30px_60px_-30px_rgba(31,60,48,0.45)] ring-1 ring-black/10">
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-3.5">
          <div>
            <p className="text-sm font-semibold text-[#1b2620]">The Corner Café</p>
            <p className="text-xs text-[#6b746e]">Week of 12 Jan</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#6b746e]">Wages this week</p>
            <p className="text-sm font-semibold text-[#1f5c46]">$2,184 of $2,400</p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-1.5 p-2.5 text-center text-xs">
            <thead>
              <tr>
                <th scope="col" className="w-24 text-left font-medium text-[#6b746e]">
                  <span className="sr-only">Staff</span>
                </th>
                {days.map((d) => (
                  <th key={d} scope="col" className="pb-1 font-medium text-[#6b746e]">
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
                    <span className="block text-[11px] text-[#6b746e]">{p.role}</span>
                  </th>
                  {p.week.map((c, i) => (
                    <td key={i} className={`rounded-lg py-2.5 font-medium ${cellStyle[c.kind ?? "mid"]}`}>
                      {c.t}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="absolute -bottom-2 right-2 w-64 sm:-bottom-28 rounded-2xl bg-[#1b2620] p-4 text-white shadow-xl sm:-right-6">
        <p className="text-[11px] uppercase tracking-wider text-white/60">Swap request</p>
        <p className="mt-1 text-sm">
          <strong>Tom</strong> can&apos;t do Saturday 7–3. <strong>Priya</strong> offered to take it.
        </p>
        <div className="mt-3 flex gap-2">
          <span className="rounded-lg bg-[#f6d58e] px-3 py-1.5 text-xs font-semibold text-[#1b2620]">Approve</span>
          <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs">Not yet</span>
        </div>
      </div>
    </div>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-bold tracking-tight text-[#1b2620]">
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="1" y="1" width="22" height="22" rx="6" fill="#1f5c46" />
        <rect x="5" y="6" width="6" height="4" rx="1.5" fill="#f6d58e" />
        <rect x="13" y="6" width="6" height="4" rx="1.5" fill="#fff" opacity=".9" />
        <rect x="5" y="13" width="6" height="4" rx="1.5" fill="#fff" opacity=".9" />
        <rect x="13" y="13" width="6" height="4" rx="1.5" fill="#e4572e" />
      </svg>
      Rota
    </span>
  );
}

const faqs = [
  {
    q: "Do my staff need to download an app?",
    a: "No. Everyone gets a link by text. It opens in the browser on whatever phone they have, and it remembers them next time.",
  },
  {
    q: "What if two people want the same shift?",
    a: "The first person to offer gets it held for them, and you approve or pick someone else. Nothing changes on the rota until you say so.",
  },
  {
    q: "Can I export hours for payroll?",
    a: "Yes. At the end of the week you can download hours per person as a CSV that drops straight into most payroll tools.",
  },
  {
    q: "Is there a contract?",
    a: "No. You pay month to month and can cancel from the settings page. If you cancel, you keep your data for 30 days to export it.",
  },
  {
    q: "When can I start using it?",
    a: "We're letting cafés in from the waitlist in small groups so we can help each one set up. Join and we'll email you when it's your turn.",
  },
];

export default function RotaPage() {
  return (
    <div className="min-h-screen bg-[#fbf7f0] font-sans text-[#1b2620]">
      <div className="bg-[#1b2620] px-4 py-2 text-center text-xs text-white/80">
        Concept demo. Rota isn&apos;t a real product, it&apos;s a landing page I designed and built.{" "}
        <a href="/" className="font-medium text-white underline underline-offset-2">
          Turuu&apos;s portfolio
        </a>
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" aria-label="Rota home">
          <Logo />
        </a>
        <nav className="flex items-center gap-6 text-sm text-[#3c4741]">
          <a href="#features" className="hidden hover:text-[#1b2620] sm:inline">Features</a>
          <a href="#pricing" className="hidden hover:text-[#1b2620] sm:inline">Pricing</a>
          <a href="#faq" className="hidden hover:text-[#1b2620] sm:inline">FAQ</a>
          <a href="#join" className="rounded-xl bg-[#1f5c46] px-4 py-2 font-semibold text-white hover:bg-[#184a38]">
            Join the waitlist
          </a>
        </nav>
      </header>

      <main id="top">
        {/* hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-10 lg:grid-cols-[1fr_1.15fr] lg:pt-16">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#f6d58e]/60 px-3 py-1 text-xs font-medium text-[#5a4210]">
              For cafés, bakeries and small restaurants
            </p>
            <h1 className="mt-5 text-[2.7rem] font-bold leading-[1.02] tracking-tight sm:text-6xl">
              Next week&apos;s rota, done before your coffee gets cold.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3c4741]">
              Rota builds your staff schedule from everyone&apos;s availability, lets your team swap
              shifts from their phones, and shows you what the week will cost before you post it.
            </p>
            <div className="mt-8">
              <WaitlistForm id="email-hero" />
              <p className="mt-3 text-sm text-[#5d6660]">Free while we&apos;re in beta. No card needed.</p>
            </div>
          </div>
          <RotaMock />
        </section>

        {/* problem */}
        <section className="border-y border-black/5 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:grid-cols-3">
            {[
              ["Sunday night spreadsheets", "You build next week's rota after close, with everyone's texts open in another tab."],
              ["“Can anyone cover Saturday?”", "One shift, a dozen replies in the group chat, and you still end up doing it yourself."],
              ["Surprises on payday", "You only find out the week ran over budget when the wages go out."],
            ].map(([big, small]) => (
              <div key={big}>
                <p className="text-xl font-semibold tracking-tight text-[#1f5c46]">{big}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3c4741]">{small}</p>
              </div>
            ))}
          </div>
        </section>

        {/* features */}
        <section id="features" className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight">
            Everything the whiteboard in the back room did, minus the photos of it in the group chat.
          </h2>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <div className="flex flex-wrap gap-1.5" aria-hidden>
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => (
                  <span
                    key={d}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${
                      i === 2 || i === 4 ? "bg-[#f1ede5] text-[#5f6661] line-through" : "bg-[#d9eadf] text-[#1f3d30]"
                    }`}
                  >
                    {d}
                  </span>
                ))}
              </div>
              <h3 className="mt-6 text-xl font-semibold">Availability in, rota out</h3>
              <p className="mt-2 leading-relaxed text-[#3c4741]">
                Staff tick the days they can work. Rota fills the week around them, and you drag
                things around if you want to.
              </p>
            </article>

            <article className="rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <div className="rounded-2xl bg-[#fbf7f0] p-3 text-sm" aria-hidden>
                <p className="text-[#3c4741]">
                  <strong>Tom</strong> offered Sat 7–3
                </p>
                <p className="mt-1 text-[#1f5c46]">
                  <strong>Priya</strong> took it · waiting for you
                </p>
              </div>
              <h3 className="mt-6 text-xl font-semibold">Swaps without the group chat</h3>
              <p className="mt-2 leading-relaxed text-[#3c4741]">
                Someone can&apos;t make Saturday? They offer the shift, a coworker takes it, you tap
                approve. Everyone sees the new rota.
              </p>
            </article>

            <article className="rounded-3xl bg-white p-7 ring-1 ring-black/5">
              <div aria-hidden>
                <div className="flex justify-between text-xs text-[#5d6660]">
                  <span>Wages</span>
                  <span>$2,184 / $2,400</span>
                </div>
                <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#f1ede5]">
                  <div className="h-full w-[91%] rounded-full bg-[#1f5c46]" />
                </div>
              </div>
              <h3 className="mt-6 text-xl font-semibold">Know the cost before you post</h3>
              <p className="mt-2 leading-relaxed text-[#3c4741]">
                The wage bill updates as you plan, so you see you&apos;re over budget on Tuesday,
                not on payday.
              </p>
            </article>
          </div>

          <div className="mt-6 grid gap-6 rounded-3xl bg-[#1f5c46] p-8 text-white sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <h3 className="text-xl font-semibold">Works on the phone they already have</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-white/80">
                No app to install and no passwords to forget. Staff get their shifts by text, with a
                link to the full week.
              </p>
            </div>
            <div className="max-w-xs rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm text-[#1b2620]" aria-hidden>
              Hi Priya, you&apos;re on Sat 7–3 and Sun 11–7 this week. Full rota: rota.app/w/corner
            </div>
          </div>
        </section>

        {/* how */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="text-4xl font-bold tracking-tight">Set up on a quiet afternoon</h2>
            <ol className="mt-12 grid gap-10 sm:grid-cols-3">
              {[
                ["Add your team", "Names, roles and phone numbers. Paste them in from a spreadsheet if you have one."],
                ["Collect availability", "Send one link. Everyone ticks their days in about a minute."],
                ["Post the rota", "Check the wage bill, move what you like, and post. Everyone gets a text."],
              ].map(([t, d], i) => (
                <li key={t}>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f6d58e] text-sm font-bold text-[#5a4210]">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{t}</h3>
                  <p className="mt-2 leading-relaxed text-[#3c4741]">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* pricing */}
        <section id="pricing" className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="text-4xl font-bold tracking-tight">Simple pricing</h2>
          <p className="mt-3 text-lg text-[#3c4741]">Pay per person on the rota. No setup fee.</p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5">
              <h3 className="font-semibold">Small team</h3>
              <p className="mt-4 text-4xl font-bold tracking-tight">Free</p>
              <p className="mt-1 text-sm text-[#5d6660]">up to 5 staff</p>
              <ul className="mt-6 space-y-2.5 text-[15px] text-[#3c4741]">
                <li>One location</li>
                <li>Availability and shift swaps</li>
                <li>Shifts by text</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-[#1b2620] p-8 text-white">
              <h3 className="font-semibold">Café</h3>
              <p className="mt-4 text-4xl font-bold tracking-tight">
                $4<span className="text-lg font-medium text-white/70"> / staff / month</span>
              </p>
              <p className="mt-1 text-sm text-white/70">billed monthly</p>
              <ul className="mt-6 space-y-2.5 text-[15px] text-white/85">
                <li>Unlimited staff</li>
                <li>Wage bill and budget alerts</li>
                <li>Payroll export (CSV)</li>
                <li>Everything in Small team</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-8 ring-1 ring-black/5">
              <h3 className="font-semibold">A few locations</h3>
              <p className="mt-4 text-4xl font-bold tracking-tight">Let&apos;s talk</p>
              <p className="mt-1 text-sm text-[#5d6660]">3 sites or more</p>
              <ul className="mt-6 space-y-2.5 text-[15px] text-[#3c4741]">
                <li>Staff shared across sites</li>
                <li>One view of every rota</li>
                <li>Help moving your old schedules over</li>
              </ul>
            </div>
          </div>
        </section>

        {/* faq */}
        <section id="faq" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-4xl font-bold tracking-tight">Questions</h2>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                    {f.q}
                    <span aria-hidden className="text-2xl leading-none text-[#1f5c46] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-xl leading-relaxed text-[#3c4741]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* cta */}
        <section id="join" className="px-5 py-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#1f5c46] px-8 py-16 text-center text-white sm:px-16">
            <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Get your Sunday evenings back.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-white/80">
              Join the waitlist and we&apos;ll help you set up your first rota ourselves.
            </p>
            <div className="mt-8 flex justify-center">
              <WaitlistForm id="email-cta" dark />
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pb-10 text-sm text-[#5d6660]">
        <Logo />
        <p>
          A concept product designed and built by{" "}
          <a href="/" className="font-medium text-[#1b2620] underline underline-offset-2">
            Turuu
          </a>
          , as a demo.
        </p>
      </footer>
    </div>
  );
}
