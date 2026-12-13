import type { Metadata } from "next";
import CheckForm from "./CheckForm";
import Pricing from "./Pricing";

export const metadata: Metadata = {
  title: "Pingwell: uptime monitoring for small teams",
  description:
    "Pingwell checks your site every 30 seconds from six regions and tells you on Slack, SMS or email the moment it breaks. A concept demo by Turuu.",
  openGraph: {
    title: "Pingwell: find out your site is down before your customers do",
    description: "A concept landing page for an uptime monitoring tool, designed and built by Turuu.",
  },
};

// 60 days of status per monitor: 0 ok, 1 slow, 2 down
const monitors: { name: string; uptime: string; ms: number; days: number[] }[] = [
  { name: "yourstore.com", uptime: "99.98%", ms: 142, days: Array.from({ length: 60 }, (_, i) => (i === 41 ? 2 : i === 17 ? 1 : 0)) },
  { name: "api.yourstore.com", uptime: "99.91%", ms: 88, days: Array.from({ length: 60 }, (_, i) => (i === 23 || i === 24 ? 2 : i === 50 ? 1 : 0)) },
  { name: "checkout.yourstore.com", uptime: "100%", ms: 201, days: Array.from({ length: 60 }, () => 0) },
];

const barColor = ["bg-[#b7f34a]", "bg-[#f5c542]", "bg-[#ff5d5d]"];

// response time line, last 24 hours
const points = [138, 142, 131, 150, 147, 139, 135, 160, 182, 240, 410, 198, 151, 140, 137, 144, 139, 133, 141, 149, 143, 138, 136, 142];

function Sparkline() {
  const w = 480;
  const h = 90;
  const max = 450;
  const step = w / (points.length - 1);
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${(i * step).toFixed(1)},${(h - (p / max) * h).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" role="img" aria-label="Response time over the last 24 hours, with one spike to 410 milliseconds">
      <defs>
        <linearGradient id="fade" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#b7f34a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#b7f34a" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${w},${h} L0,${h} Z`} fill="url(#fade)" />
      <path d={d} fill="none" stroke="#b7f34a" strokeWidth="2" strokeLinejoin="round" />
      <circle cx={10 * step} cy={h - (410 / max) * h} r="4" fill="#ff5d5d" />
    </svg>
  );
}

function Dashboard() {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#11151a] shadow-[0_40px_80px_-40px_rgba(183,243,74,0.25)]">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <p className="flex items-center gap-2 text-sm font-medium">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b7f34a] opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#b7f34a]" />
          </span>
          All systems up
        </p>
        <p className="font-mono text-xs text-white/60">last check 12s ago</p>
      </div>
      <div className="space-y-5 px-5 py-5">
        {monitors.map((m) => (
          <div key={m.name}>
            <div className="flex items-baseline justify-between gap-3 font-mono text-xs">
              <span className="truncate text-white/90">{m.name}</span>
              <span className="shrink-0 text-white/60">
                {m.ms}ms · <span className="text-white">{m.uptime}</span>
              </span>
            </div>
            <div className="mt-2 flex h-7 gap-[2px]" aria-hidden>
              {m.days.map((s, i) => (
                <span key={i} className={`flex-1 rounded-[2px] ${barColor[s]} ${s === 0 ? "opacity-80" : ""}`} />
              ))}
            </div>
          </div>
        ))}
        <p className="sr-only">Three monitors. One short outage on yourstore.com and two days of downtime on the API in the last 60 days.</p>
      </div>
      <div className="border-t border-white/10 px-5 pb-3 pt-4">
        <div className="flex justify-between font-mono text-xs text-white/60">
          <span>Response time, 24h</span>
          <span>
            p95 <span className="text-white">198ms</span>
          </span>
        </div>
        <Sparkline />
      </div>
    </div>
  );
}

function Logo() {
  return (
    <span className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white">
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6">
        <rect width="24" height="24" rx="6" fill="#b7f34a" />
        <path d="M4 13h4l2-5 4 9 2-4h4" fill="none" stroke="#0b0d10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Pingwell
    </span>
  );
}

const features = [
  {
    title: "Checked every 30 seconds",
    text: "From Frankfurt, London, Virginia, São Paulo, Singapore and Sydney. We only call it down when two regions agree, so a blip in one place doesn't wake you up.",
    tag: "6 regions",
  },
  {
    title: "Alerts where you already are",
    text: "Slack, SMS, email or a webhook. Pick who gets woken up at night and who only hears about it in the morning.",
    tag: "#alerts",
  },
  {
    title: "A status page your customers can see",
    text: "One link that shows what's up and what's being fixed, so your support inbox doesn't fill with 'is it just me?'",
    tag: "status.yourstore.com",
  },
  {
    title: "Warnings before things expire",
    text: "We tell you 30, 14 and 3 days before your SSL certificate or domain runs out. The most boring outage is the one you saw coming.",
    tag: "SSL · domains",
  },
];

const faqs = [
  ["How fast will I hear about an outage?", "Usually within a minute. We check every 30 seconds, confirm from a second region, then send the alert."],
  ["Will it slow my site down?", "No. A check is one small request, the same as a single visitor opening your home page."],
  ["Can I check things that aren't websites?", "Yes. Pingwell also checks APIs, ports and scheduled jobs that are meant to check in on a timer."],
  ["What happens when I hit my monitor limit?", "Nothing breaks. We email you, and new monitors wait until you remove one or move up a plan."],
];

export default function PingwellPage() {
  return (
    <div className="min-h-screen bg-[#0b0d10] font-sans text-[#e6e8eb]">
      <div className="border-b border-white/10 bg-[#b7f34a] px-4 py-2 text-center text-xs text-[#0b0d10]">
        Concept demo. Pingwell isn&apos;t a real product, it&apos;s a landing page I designed and built.{" "}
        <a href="/" className="font-semibold underline underline-offset-2">
          Turuu&apos;s portfolio
        </a>
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" aria-label="Pingwell home">
          <Logo />
        </a>
        <nav className="flex items-center gap-6 text-sm text-white/75">
          <a href="#features" className="hidden hover:text-white sm:inline">Features</a>
          <a href="#pricing" className="hidden hover:text-white sm:inline">Pricing</a>
          <a href="#faq" className="hidden hover:text-white sm:inline">FAQ</a>
          <a href="#start" className="rounded-lg border border-white/20 px-4 py-2 font-medium text-white hover:border-white/40">
            Start free
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-12 lg:grid-cols-[1.05fr_1fr] lg:pt-20">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#b7f34a]">Uptime monitoring for small teams</p>
              <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl">
                Find out your site is down before your customers tell you.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
                Pingwell checks your site every 30 seconds from six regions and pings you on Slack, SMS or
                email the moment something breaks. Setting it up takes about a minute.
              </p>
              <div className="mt-8">
                <CheckForm id="url-hero" />
              </div>
            </div>
            <Dashboard />
          </div>
        </section>

        <section id="features" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-white">
              The boring, reliable kind of software. You&apos;ll forget it&apos;s there until it saves you.
            </h2>
            <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {features.map((f) => (
                <article key={f.title} className="bg-[#0b0d10] p-8">
                  <p className="font-mono text-xs text-[#b7f34a]">{f.tag}</p>
                  <h3 className="mt-4 text-xl font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/70">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight text-white">Or add it from your terminal</h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/70">
                One command adds a monitor, and the same config file lives in your repo next to your code.
              </p>
            </div>
            <pre className="overflow-x-auto rounded-2xl border border-white/10 bg-black/50 p-6 font-mono text-[13px] leading-7 text-white/80">
              <code>
                <span className="text-white/60">$</span> npx pingwell add https://yourstore.com --every 30s{"\n"}
                <span className="text-[#b7f34a]">✓</span> Monitor created{"\n"}
                <span className="text-[#b7f34a]">✓</span> Alerts go to #ops on Slack{"\n"}
                <span className="text-white/60">$</span> npx pingwell status{"\n"}
                {"  "}yourstore.com{"        "}<span className="text-[#b7f34a]">up</span>{"   "}142ms{"\n"}
                {"  "}api.yourstore.com{"    "}<span className="text-[#b7f34a]">up</span>{"    "}88ms
              </code>
            </pre>
          </div>
        </section>

        <section id="pricing" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="text-4xl font-semibold tracking-tight text-white">Pricing</h2>
            <p className="mt-3 text-lg text-white/70">Start free. Move up when the site starts making money.</p>
            <Pricing />
          </div>
        </section>

        <section id="faq" className="border-t border-white/10">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[1fr_1.6fr]">
            <h2 className="text-4xl font-semibold tracking-tight text-white">Questions</h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {faqs.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-white">
                    {q}
                    <span aria-hidden className="font-mono text-[#b7f34a] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-xl leading-relaxed text-white/70">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="start" className="border-t border-white/10">
          <div className="mx-auto max-w-6xl px-5 py-24 text-center">
            <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Sleep through the night. We&apos;ll wake you if we have to.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-white/70">Free for 5 monitors. No card needed.</p>
            <div className="mt-8 flex justify-center">
              <CheckForm id="url-cta" />
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-8 text-sm text-white/60">
        <Logo />
        <p>
          A concept product designed and built by{" "}
          <a href="/" className="font-medium text-white underline underline-offset-2">
            Turuu
          </a>
          , as a demo.
        </p>
      </footer>
    </div>
  );
}
