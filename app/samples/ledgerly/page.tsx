import type { Metadata } from "next";
import SampleBanner from "@/app/components/SampleBanner";

export const metadata: Metadata = {
  title: "Ledgerly | Sample landing page by Turuu",
  description: "A concept landing page for a freelancer invoicing tool, designed and built by Turuu.",
};

const steps = [
  { n: "1", title: "Send a clean invoice", text: "Pick a client, add your hours, and send. It takes about a minute." },
  { n: "2", title: "Let reminders do the chasing", text: "Polite reminders go out before and after the due date, so you never have to write one." },
  { n: "3", title: "Get paid in any currency", text: "Clients pay by card or bank transfer, and you see every payment the moment it lands." },
];

export default function Ledgerly() {
  return (
    <div className="min-h-screen bg-[#f7faf8] text-[#0d1f17]">
      <SampleBanner />

      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-600 text-sm text-white">L</span>
          Ledgerly
        </span>
        <nav className="hidden gap-7 text-sm text-[#0d1f17]/60 md:flex">
          <a href="#how" className="hover:text-[#0d1f17]">How it works</a>
          <a href="#pricing" className="hover:text-[#0d1f17]">Pricing</a>
        </nav>
        <a href="#pricing" className="rounded-full bg-emerald-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-emerald-700">
          Get started
        </a>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-16 md:pt-24 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="text-sm font-medium text-emerald-700">Invoicing for freelancers</span>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Get paid on time, every time.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#0d1f17]/65">
            Ledgerly sends the invoice, chases the late ones and tracks every payment, so you can spend your time on
            the work, not the paperwork.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#pricing" className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700">
              Send your first invoice free
            </a>
            <a href="#how" className="rounded-full border border-[#0d1f17]/15 bg-white px-5 py-2.5 text-sm font-medium hover:border-[#0d1f17]/30">
              How it works
            </a>
          </div>
          <p className="mt-6 text-sm text-[#0d1f17]/50">No card needed · Cancel anytime</p>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-0 rounded-[2rem] bg-gradient-to-br from-emerald-200/60 to-lime-100/40 blur-2xl" />
          <div className="relative rounded-2xl border border-[#0d1f17]/10 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-[#0d1f17]/50">Invoice #0142</p>
                <p className="mt-1 font-semibold">Northwind Studio</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800">Paid</span>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              {[
                ["Website redesign", "$1,800.00"],
                ["Copywriting, 6 hours", "$360.00"],
                ["Hosting setup", "$90.00"],
              ].map(([item, amt]) => (
                <div key={item} className="flex justify-between border-b border-dashed border-[#0d1f17]/10 pb-3">
                  <span className="text-[#0d1f17]/70">{item}</span>
                  <span className="font-medium">{amt}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>$2,250.00</span>
            </div>
            <div className="mt-6 rounded-xl bg-[#f7faf8] p-4">
              <div className="flex items-center justify-between text-xs text-[#0d1f17]/60">
                <span>Paid 3 days early</span>
                <span>via bank transfer</span>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-emerald-100">
                <div className="h-1.5 w-full rounded-full bg-emerald-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#0d1f17]/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 text-center sm:grid-cols-3">
          {[
            ["2 days", "Faster average payment"],
            ["0", "Reminder emails you write"],
            ["35+", "Currencies supported"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="text-3xl font-semibold tracking-tight text-emerald-700">{num}</div>
              <div className="mt-1 text-sm text-[#0d1f17]/60">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="max-w-lg text-3xl font-semibold tracking-tight md:text-4xl">Three steps. Then you&apos;re done.</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-[#0d1f17]/10 bg-white p-7">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-50 font-semibold text-emerald-700">
                {s.n}
              </span>
              <h3 className="mt-5 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0d1f17]/65">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-5 pb-24">
        <div className="grid items-center gap-10 rounded-3xl bg-[#0d1f17] p-10 text-white md:grid-cols-[1.2fr_1fr] md:p-14">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">One plan. Everything in it.</h2>
            <p className="mt-4 max-w-md text-white/65">
              Unlimited clients, invoices and reminders. Your first three invoices are free.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-7 text-[#0d1f17]">
            <div className="flex items-baseline gap-1">
              <span className="text-5xl font-semibold tracking-tight">$9</span>
              <span className="text-[#0d1f17]/55">/ month</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              {["Unlimited invoices", "Automatic reminders", "Card and bank payments", "Tax-ready exports"].map((i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-emerald-600">✓</span> {i}
                </li>
              ))}
            </ul>
            <div className="mt-7 rounded-full bg-emerald-600 py-2.5 text-center text-sm font-medium text-white">
              Start free
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#0d1f17]/10 py-10 text-center text-sm text-[#0d1f17]/45">
        Ledgerly is a concept product. Page designed and built by Turuu.
      </footer>
    </div>
  );
}
