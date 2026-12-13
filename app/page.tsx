import Link from "next/link";

const EMAIL = "turuuzbi@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Project inquiry")}`;

const packages = [
  {
    name: "Launch page",
    price: "$350",
    time: "About 1 week",
    blurb: "One sharp page to launch a product or collect a waitlist.",
    items: [
      "Up to 6 sections, designed for your product",
      "Mobile-first and fast to load",
      "Signup, waitlist or contact form",
      "Basic SEO, social preview and analytics",
      "Two rounds of changes",
    ],
  },
  {
    name: "Business site",
    price: "$800",
    time: "About 2 weeks",
    blurb: "A full marketing site that grows with the product.",
    items: [
      "Up to 5 pages: home, pricing, about, blog, contact",
      "Blog or changelog you can update",
      "Forms wired to your email or tools",
      "SEO setup for every page",
      "Two rounds of changes",
    ],
    featured: true,
  },
  {
    name: "Web app",
    price: "From $2,000",
    time: "4 weeks and up",
    blurb: "Dashboards, booking tools and internal apps, end to end.",
    items: [
      "Sign-in, user roles and admin panel",
      "PostgreSQL database with Prisma",
      "Payments and email integrations",
      "Deployed and handed over with the code",
      "Fixed quote after a short brief",
    ],
  },
];

const steps = [
  {
    title: "Brief",
    text: "Send me your product, audience and a few sites you like. I reply within 24 hours with a fixed quote.",
  },
  {
    title: "Design",
    text: "You get a first design to react to within a few days, before any heavy building starts.",
  },
  {
    title: "Build",
    text: "I build in Next.js and share a live preview link, so you can watch it come together.",
  },
  {
    title: "Launch",
    text: "I deploy it to your domain and hand over the code. It's yours to keep.",
  },
];

const faqs = [
  {
    q: "How do I pay?",
    a: "50% upfront and 50% at launch. You can pay in USDC on Solana or by international bank wire.",
  },
  {
    q: "You're in Mongolia. Will time zones be a problem?",
    a: "No. I'm on UTC+8, so my evenings overlap with the UK workday and US East Coast mornings. Most of the work runs fine over email and short calls.",
  },
  {
    q: "I don't have copy yet.",
    a: "That's fine. I can write a first draft from your notes, and we polish it together.",
  },
  {
    q: "Do I own the code?",
    a: "Yes. You get the full source in your own GitHub, and the site runs on your own hosting account.",
  },
  {
    q: "What about changes after launch?",
    a: "Small fixes in the first two weeks are free. After that, a care plan covers edits and updates for $50 a month.",
  },
];

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-brand" fill="none">
      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BrowserFrame({ children, url }: { children: React.ReactNode; url: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.12)]">
      <div className="flex items-center gap-2 border-b border-line bg-soft px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[11px] text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-brand">{children}</p>;
}

export default function Home() {
  return (
    <main id="top">
      {/* Nav */}
      <header className="sticky top-0 z-30 border-b border-line/70 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="font-semibold tracking-tight">
            turuu<span className="text-brand">.</span>dev
          </a>
          <div className="hidden items-center gap-7 text-sm text-muted md:flex">
            <a href="#work" className="hover:text-ink">Work</a>
            <a href="#samples" className="hover:text-ink">Samples</a>
            <a href="#pricing" className="hover:text-ink">Pricing</a>
            <a href="#process" className="hover:text-ink">Process</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
          </div>
          <a
            href={MAILTO}
            className="rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-white transition hover:bg-ink/85"
          >
            Start a project
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_50%_0%,#eef0ff_0%,rgba(255,255,255,0)_70%)]"
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-20 md:pt-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Available for new projects
          </div>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
            Landing pages that turn visitors into signups.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I design and build fast Next.js landing pages and web apps for SaaS founders. Launch pages from{" "}
            <span className="font-medium text-ink">$350</span>, live in about a week.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={MAILTO}
              className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand/90"
            >
              Email me about your project <Arrow />
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium transition hover:border-ink/30"
            >
              See my work
            </a>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-muted">Readers on Manga Yume</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">1,700+</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Products shipped</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">3</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Reply time</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">&lt; 24h</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Work */}
      <section id="work" className="scroll-mt-16 border-t border-line bg-soft">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionLabel>Case study</SectionLabel>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Manga Yume: a reading platform I built and run myself.
          </h2>

          <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <BrowserFrame url="yumemanga.mn">
              <div className="bg-[#0f1117] p-5 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Manga Yume</span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px]">Premium</span>
                </div>
                <div className="mt-5 grid grid-cols-4 gap-2.5">
                  {["#f43f5e", "#8b5cf6", "#0ea5e9", "#f59e0b", "#10b981", "#ec4899", "#6366f1", "#14b8a6"].map((c, i) => (
                    <div key={i} className="space-y-1.5">
                      <div
                        className="aspect-[3/4] rounded-md"
                        style={{ background: `linear-gradient(160deg, ${c}, #1f2230)` }}
                      />
                      <div className="h-1.5 w-4/5 rounded bg-white/20" />
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 rounded-lg bg-white/5 p-3">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-fuchsia-500 to-indigo-500" />
                  <div className="flex-1 space-y-1.5">
                    <div className="h-1.5 w-2/3 rounded bg-white/25" />
                    <div className="h-1.5 w-1/3 rounded bg-white/15" />
                  </div>
                  <span className="text-[10px] text-white/60">New chapter</span>
                </div>
              </div>
            </BrowserFrame>

            <div className="space-y-7">
              <div>
                <h3 className="text-sm font-semibold">The problem</h3>
                <p className="mt-1.5 leading-relaxed text-muted">
                  A translator needed a home for Mongolian manga translations: somewhere readers could follow
                  series, keep their place, and pay for early access.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">What I built</h3>
                <p className="mt-1.5 leading-relaxed text-muted">
                  A full reading platform with a chapter reader, saved progress, bookmarks, ratings, comments, a
                  release schedule, a news feed and paid premium plans. I designed it, built it, deployed it and run it.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold">The result</h3>
                <p className="mt-1.5 leading-relaxed text-muted">
                  Over <span className="font-medium text-ink">1,700 readers</span> use it, and premium plans bring in
                  real payments.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Clerk", "Cloudflare R2"].map((t) => (
                  <span key={t} className="rounded-full border border-line bg-white px-2.5 py-1 font-mono text-[11px] text-muted">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href="https://yumemanga.mn"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
              >
                Visit yumemanga.mn <Arrow />
              </a>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Trip</h3>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700">Live</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A group trip planner with ready-made itineraries, destination facts and shared planning. I led a
                team of three.
              </p>
              <div className="mt-4 flex gap-4 text-sm font-medium">
                <a href="https://trip-murex-seven.vercel.app" target="_blank" rel="noreferrer" className="text-brand hover:underline">
                  Live site
                </a>
                <a href="https://github.com/HOP-2A/trip" target="_blank" rel="noreferrer" className="text-muted hover:text-ink">
                  Code
                </a>
              </div>
            </div>
            <div className="rounded-xl border border-line bg-white p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Chronos</h3>
                <span className="rounded-full bg-soft px-2 py-0.5 text-xs text-muted">Completed</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Appointment booking and staff scheduling, with separate dashboards for customers, staff, company
                admins and a super admin. I led a team of three.
              </p>
              <div className="mt-4 flex gap-4 text-sm font-medium">
                <a href="https://github.com/HOP-2A/chronos" target="_blank" rel="noreferrer" className="text-brand hover:underline">
                  Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Samples */}
      <section id="samples" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionLabel>Sample landing pages</SectionLabel>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
              The kind of page you&apos;d get.
            </h2>
            <p className="max-w-sm text-sm text-muted">
              Two concept products, built the same way I build for clients. Click through to see the full pages.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <Link href="/samples/fluxnote" className="group block">
              <BrowserFrame url="fluxnote.app">
                <div className="bg-[#0b0b14] px-6 pb-8 pt-10 text-center text-white">
                  <div className="mx-auto w-fit rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] text-violet-200">
                    AI meeting notes
                  </div>
                  <div className="mx-auto mt-4 max-w-xs text-xl font-semibold leading-tight">
                    Every meeting, summed up before you close the tab.
                  </div>
                  <div className="mx-auto mt-4 h-7 w-28 rounded-full bg-violet-500" />
                  <div className="mx-auto mt-6 h-24 max-w-sm rounded-lg border border-white/10 bg-gradient-to-b from-violet-500/20 to-transparent" />
                </div>
              </BrowserFrame>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Fluxnote</h3>
                  <p className="text-sm text-muted">Dark, product-led launch page for an AI tool</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition group-hover:gap-2.5">
                  View <Arrow />
                </span>
              </div>
            </Link>

            <Link href="/samples/ledgerly" className="group block">
              <BrowserFrame url="ledgerly.io">
                <div className="bg-[#f7faf8] px-6 pb-8 pt-10">
                  <div className="grid grid-cols-[1.2fr_1fr] items-center gap-4">
                    <div>
                      <div className="text-[10px] font-medium text-emerald-700">Invoicing for freelancers</div>
                      <div className="mt-2 text-xl font-semibold leading-tight text-[#0d1f17]">
                        Get paid on time, every time.
                      </div>
                      <div className="mt-4 h-7 w-24 rounded-full bg-emerald-600" />
                    </div>
                    <div className="rounded-lg border border-emerald-900/10 bg-white p-3 shadow-sm">
                      <div className="h-1.5 w-1/2 rounded bg-emerald-900/20" />
                      <div className="mt-3 space-y-1.5">
                        <div className="h-1.5 rounded bg-emerald-900/10" />
                        <div className="h-1.5 w-4/5 rounded bg-emerald-900/10" />
                        <div className="h-1.5 w-3/5 rounded bg-emerald-900/10" />
                      </div>
                      <div className="mt-3 h-5 w-14 rounded bg-emerald-100" />
                    </div>
                  </div>
                </div>
              </BrowserFrame>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Ledgerly</h3>
                  <p className="text-sm text-muted">Light, trust-first page for a fintech tool</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand transition group-hover:gap-2.5">
                  View <Arrow />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-16 border-t border-line bg-soft">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            Fixed prices. No surprises.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            You know the full price before I start. 50% upfront, 50% when it goes live.
          </p>

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 ${
                  p.featured ? "border-brand shadow-[0_12px_32px_-16px_rgba(79,70,229,0.45)]" : "border-line"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-brand px-2.5 py-0.5 text-xs font-medium text-white">
                    Most popular
                  </span>
                )}
                <h3 className="font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted">{p.blurb}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">{p.price}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{p.time}</p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2.5">
                      <Check />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(`${p.name} inquiry`)}`}
                  className={`mt-8 inline-flex justify-center rounded-full px-4 py-2.5 text-sm font-medium transition ${
                    p.featured
                      ? "bg-brand text-white hover:bg-brand/90"
                      : "border border-line hover:border-ink/30"
                  }`}
                >
                  Ask about {p.name.toLowerCase()}
                </a>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Need it kept up to date after launch? A care plan covers edits and updates for $50 a month.
          </p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <SectionLabel>Process</SectionLabel>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
            From brief to live in four steps.
          </h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl border border-line p-6">
                <span className="font-mono text-xs text-brand">0{i + 1}</span>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section className="border-t border-line bg-soft">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[auto_1fr] md:items-start">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-ink text-2xl font-semibold text-white">
            T
          </div>
          <div>
            <SectionLabel>About</SectionLabel>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">Hi, I&apos;m Turuu.</h2>
            <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-muted">
              <p>
                I&apos;m a full-stack developer in Ulaanbaatar, Mongolia. I trained in Pinecone Academy&apos;s intensive
                full-stack program, where I led a team of three across two products.
              </p>
              <p>
                I work in Next.js, TypeScript, Prisma and PostgreSQL, and I run my own product in production, so I
                care about what happens after launch too. My English is IELTS band 8, so we&apos;ll have no trouble
                understanding each other.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto max-w-3xl px-5 py-24">
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Questions founders ask.</h2>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {f.q}
                  <span className="text-muted transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-16 text-center text-white md:px-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(79,70,229,0.45),transparent)]"
            />
            <h2 className="relative text-3xl font-semibold tracking-tight md:text-4xl">Got a product to launch?</h2>
            <p className="relative mx-auto mt-4 max-w-md text-white/70">
              Tell me what you&apos;re building. I&apos;ll reply within 24 hours with a plan and a fixed price.
            </p>
            <a
              href={MAILTO}
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white/90"
            >
              {EMAIL} <Arrow />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted">
          <span>© 2026 Turuu. Built with Next.js.</span>
          <div className="flex gap-5">
            <a href="https://github.com/turuuzbi" target="_blank" rel="noreferrer" className="hover:text-ink">
              GitHub
            </a>
            <a href={MAILTO} className="hover:text-ink">
              Email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
