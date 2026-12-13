import type { Metadata } from "next";
import SampleBanner from "@/app/components/SampleBanner";

export const metadata: Metadata = {
  title: "Fluxnote | Sample landing page by Turuu",
  description: "A concept landing page for an AI meeting-notes tool, designed and built by Turuu.",
};

const features = [
  {
    title: "Summaries in seconds",
    text: "Decisions, owners and next steps, pulled out the moment the call ends.",
  },
  {
    title: "Ask your meetings",
    text: "“What did we promise the design team?” Get the answer with a link to the exact moment.",
  },
  {
    title: "Action items that follow up",
    text: "Tasks land in your tracker with a due date, and Fluxnote nudges owners before they slip.",
  },
  {
    title: "Private by default",
    text: "Recordings are encrypted and deleted on your schedule. You choose who sees what.",
  },
];

const tiers = [
  { name: "Starter", price: "$0", note: "For trying it out", items: ["10 meetings a month", "Summaries and action items", "7-day history"] },
  { name: "Pro", price: "$12", note: "Per user, per month", items: ["Unlimited meetings", "Ask across all meetings", "Tracker sync"], featured: true },
  { name: "Team", price: "$24", note: "Per user, per month", items: ["Everything in Pro", "Shared workspaces", "Admin and retention controls"] },
];

export default function Fluxnote() {
  return (
    <div className="min-h-screen bg-[#0b0b14] text-white">
      <SampleBanner dark />

      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <span className="flex items-center gap-2 font-semibold">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-gradient-to-br from-violet-400 to-fuchsia-500 text-[11px]">
            f
          </span>
          Fluxnote
        </span>
        <nav className="hidden gap-7 text-sm text-white/60 md:flex">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
        </nav>
        <a href="#pricing" className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-[#0b0b14]">
          Try it free
        </a>
      </header>

      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(139,92,246,0.35),transparent)]"
        />
        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-20 text-center md:pt-28">
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-violet-200">
            New: ask questions across every meeting
          </span>
          <h1 className="mt-7 text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
            Every meeting, summed up
            <br className="hidden md:block" /> before you close the tab.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/60">
            Fluxnote listens, writes the notes and assigns the follow-ups, so you can actually pay attention to the
            people in the room.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#pricing" className="rounded-full bg-violet-500 px-5 py-2.5 text-sm font-medium shadow-[0_0_32px_rgba(139,92,246,0.55)] hover:bg-violet-400">
              Start free
            </a>
            <a href="#features" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium hover:bg-white/5">
              See how it works
            </a>
          </div>
        </div>

        <div className="relative mx-auto max-w-5xl px-5 pb-24">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2 shadow-2xl">
            <div className="grid gap-2 rounded-xl bg-[#11111d] p-5 md:grid-cols-[1.4fr_1fr]">
              <div className="rounded-lg border border-white/10 p-5">
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>Weekly product sync · 32 min</span>
                  <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-emerald-300">Summary ready</span>
                </div>
                <h3 className="mt-4 font-medium">Decisions</h3>
                <ul className="mt-2 space-y-2 text-sm text-white/70">
                  <li>• Ship onboarding v2 behind a flag on Monday</li>
                  <li>• Move pricing page test to next sprint</li>
                </ul>
                <h3 className="mt-5 font-medium">Action items</h3>
                <ul className="mt-2 space-y-2 text-sm">
                  {[
                    ["Write rollout checklist", "Ana", "Fri"],
                    ["Update help center screenshots", "Dev", "Wed"],
                    ["Share test results with sales", "Sam", "Thu"],
                  ].map(([t, who, when]) => (
                    <li key={t} className="flex items-center justify-between rounded-md bg-white/5 px-3 py-2">
                      <span className="text-white/80">{t}</span>
                      <span className="text-xs text-white/50">
                        {who} · {when}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col rounded-lg border border-white/10 p-5">
                <span className="text-xs text-white/50">Ask Fluxnote</span>
                <div className="mt-4 self-end rounded-lg rounded-br-sm bg-violet-500/80 px-3 py-2 text-sm">
                  When did we agree to drop the old dashboard?
                </div>
                <div className="mt-3 rounded-lg rounded-bl-sm bg-white/5 px-3 py-2 text-sm text-white/80">
                  In the Nov 18 roadmap review, at 14:32. Ana proposed it, and the team agreed to remove it after
                  onboarding v2 ships.
                </div>
                <div className="mt-auto pt-6">
                  <div className="h-9 rounded-md border border-white/10 bg-white/5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <h2 className="max-w-xl text-3xl font-semibold tracking-tight md:text-4xl">
            Notes are the easy part. Follow-through is the point.
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="bg-[#0b0b14] p-8">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500/40 to-fuchsia-500/30" />
                <h3 className="mt-5 font-medium">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-5 py-24 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Simple pricing</h2>
          <p className="mt-3 text-white/60">Start free. Upgrade when your team is hooked.</p>
          <div className="mt-12 grid gap-5 text-left md:grid-cols-3">
            {tiers.map((t) => (
              <div
                key={t.name}
                className={`rounded-2xl border p-7 ${t.featured ? "border-violet-400/60 bg-violet-500/10" : "border-white/10"}`}
              >
                <h3 className="font-medium">{t.name}</h3>
                <div className="mt-4 text-4xl font-semibold">{t.price}</div>
                <p className="mt-1 text-sm text-white/50">{t.note}</p>
                <ul className="mt-6 space-y-2 text-sm text-white/75">
                  {t.items.map((i) => (
                    <li key={i}>✓ {i}</li>
                  ))}
                </ul>
                <div
                  className={`mt-8 rounded-full py-2.5 text-center text-sm font-medium ${
                    t.featured ? "bg-violet-500" : "border border-white/15"
                  }`}
                >
                  Choose {t.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/40">
        Fluxnote is a concept product. Page designed and built by Turuu.
      </footer>
    </div>
  );
}
