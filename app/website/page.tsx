import type { Metadata } from "next";
import { Squiggle, Shot, Label } from "../ui";

const EMAIL = "turuuzbi@gmail.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("A website in 5 days")}`;

export const metadata: Metadata = {
  title: "A website for your business in 5 days, fixed price | Turuu",
  description:
    "A simple website for your small business: your services, the areas you cover and a contact form. Fixed $350 (£270), ready in 5 days.",
  openGraph: {
    title: "A website for your business in 5 days, fixed price",
    description:
      "Your services, the areas you cover and a contact form. Fixed $350 (£270), ready in 5 days.",
    type: "website",
  },
};

const included = [
  {
    name: "Your services",
    text: "What you do, in plain words, with prices if you want them on there.",
  },
  {
    name: "The areas you cover",
    text: "Towns and postcodes listed clearly, so people know straight away that you come to them.",
  },
  {
    name: "A contact form",
    text: "Messages go straight to your email. Your phone number is one tap away on a mobile.",
  },
  {
    name: "Works on phones",
    text: "Most people will find you on their phone, so I build for that first. It loads fast too.",
  },
  {
    name: "Ready for Google",
    text: "A proper page title and description, so it shows up well when people search for you.",
  },
  {
    name: "Your own address",
    text: "I connect it to your own web address. If you don't have one yet, I'll help you get one in your name.",
  },
];

const steps = [
  {
    day: "Day 0",
    title: "You email me",
    text: "Tell me about your business, or just send me your Facebook page or directory listing. I'll ask a few questions and send you a short plan.",
  },
  {
    day: "Day 1",
    title: "We start",
    text: "You pay half and send any photos and wording you have. No photos? That's fine, I'll work with what we've got.",
  },
  {
    day: "Days 2 to 4",
    title: "I build, you check",
    text: "You get a link to the site as I build it, so you can look on your own phone and tell me what to change.",
  },
  {
    day: "Day 5",
    title: "It goes live",
    text: "Once you're happy, the site goes live on your address and you pay the rest.",
  },
];

const examples = [
  {
    src: "/work/warrior.jpg",
    alt: "Warrior Esports UB demo site with a dark hero and orange title",
    domain: "warrioresport.vercel.app",
    href: "https://warrioresport.vercel.app",
    label: "Demo for a local business",
    name: "Warrior Esports UB",
    text: "A gaming center in Ulaanbaatar: its zones, prices, tournaments and a map, in two languages. The same kind of site you'd get, in a louder style.",
  },
  {
    src: "/work/rota.jpg",
    alt: "Rota, a concept landing page for a café shift scheduling app",
    domain: "turuu-dev.vercel.app/demos/rota",
    href: "/demos/rota",
    label: "One-page demo",
    name: "Rota",
    text: "A one-page site in a warm, friendly style. It's a made-up product, but it shows the finish and speed you'd get.",
  },
  {
    src: "/work/erkas.jpg",
    alt: "Erka's Building Materials store home page in Mongolian",
    domain: "erkas-ecommerce.vercel.app",
    href: "https://erkas-ecommerce.vercel.app",
    label: "Client work",
    name: "Erka's Building Materials",
    text: "An online store for a building materials shop in UB. Bigger than this offer, but it's real work for a real business.",
    height: 773,
  },
  {
    src: "/work/manga-yume.jpg",
    alt: "Manga Yume home page with a banner from the series art",
    domain: "yumemanga.mn",
    href: "https://yumemanga.mn",
    label: "My own project",
    name: "Manga Yume",
    text: "The site I build and run, with over 1,700 readers signed up. I keep it running every week, so I know how to look after a live site.",
  },
];

const questions = [
  {
    q: "What do I need to give you?",
    a: "Your business name, what you do, the areas you cover and how people should contact you. Photos help but aren't required.",
  },
  {
    q: "Who owns the site?",
    a: "You do. The address is in your name and the code is yours to keep.",
  },
  {
    q: "You're in Mongolia. Is that a problem?",
    a: "Not really. I'm on UTC+8, so I build while you sleep, and my evenings line up with UK afternoons. My English is IELTS band 8, and everything happens by email.",
  },
  {
    q: "What if I need changes later?",
    a: "Email me. If you'd like me to look after it each month, with fixes and small changes, that's $50 a month, and you can stop any time.",
  },
];

export default function OfferPage() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-baseline justify-between px-6 pt-8 text-sm">
        <a href="/" className="font-serif text-2xl leading-none">
          Turuu <span className="text-muted">(Төрөө)</span>
        </a>
        <nav className="flex gap-5 text-muted">
          <a href="/#work" className="hover:text-ink">all my work</a>
          <a href={MAILTO} className="text-ink u-link">email me</a>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* intro */}
        <section className="pb-16 pt-20 sm:pt-28">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            For small businesses without a website
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] sm:text-7xl">
            A website for your business,{" "}
            <span className="relative inline-block whitespace-nowrap">
              ready in 5 days
              <Squiggle />
            </span>
            .
          </h1>
          <div className="mt-10 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              If people can only find you on Facebook or in a directory, a simple website lets
              everyone else see what you do and get in touch. I&apos;ll build one for you at a fixed
              price, so you know the cost before we start.
            </p>
            <div className="self-end">
              <p className="font-serif text-5xl leading-none">
                $350 <span className="text-3xl text-muted">/ £270</span>
              </p>
              <p className="mt-2 text-sm text-muted">Fixed price. Half to start, half when you&apos;re happy.</p>
              <a
                href={MAILTO}
                className="mt-5 inline-block rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-red"
              >
                Email me to get started
              </a>
            </div>
          </div>
        </section>

        {/* included */}
        <section className="border-t border-rule pt-14">
          <h2 className="font-serif text-4xl">What you get</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {included.map((item, i) => (
              <div key={item.name} className="border-t border-rule pt-4">
                <dt className="flex items-baseline gap-3 font-serif text-2xl">
                  <span className="font-mono text-xs text-red">{String(i + 1).padStart(2, "0")}</span>
                  {item.name}
                </dt>
                <dd className="mt-2 leading-relaxed text-ink/75">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* how it works */}
        <section className="mt-24 border-t border-rule pt-14">
          <h2 className="font-serif text-4xl">How the 5 days go</h2>
          <ol className="mt-10 divide-y divide-rule border-y border-rule">
            {steps.map((s) => (
              <li key={s.day} className="grid gap-2 py-6 sm:grid-cols-[140px_220px_1fr] sm:items-baseline">
                <span className="font-mono text-sm text-red">{s.day}</span>
                <span className="font-serif text-2xl">{s.title}</span>
                <span className="leading-relaxed text-ink/75">{s.text}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* examples */}
        <section className="mt-24 border-t border-rule pt-14">
          <h2 className="font-serif text-4xl">Some things I&apos;ve built</h2>
          <div className="mt-10 grid gap-14 sm:grid-cols-2">
            {examples.map((e, i) => (
              <article key={e.name}>
                <div className={i % 2 === 0 ? "mb-5 -rotate-1" : "mb-5 rotate-1"}>
                  <Shot src={e.src} alt={e.alt} domain={e.domain} href={e.href} height={e.height} />
                </div>
                <Label n={String(i + 1).padStart(2, "0")}>{e.label}</Label>
                <h3 className="mt-2 font-serif text-2xl">{e.name}</h3>
                <p className="mt-2 leading-relaxed text-ink/80">{e.text}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 text-ink/80">
            There&apos;s more on{" "}
            <a href="/#work" className="u-link text-ink">
              my main page
            </a>
            .
          </p>
        </section>

        {/* questions */}
        <section className="mt-24 grid gap-10 border-t border-rule pt-14 lg:grid-cols-[260px_1fr]">
          <h2 className="font-serif text-4xl">Questions</h2>
          <dl className="max-w-2xl space-y-8">
            {questions.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold">{item.q}</dt>
                <dd className="mt-2 leading-relaxed text-ink/80">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* contact */}
        <section className="mt-28 pb-24">
          <p className="font-serif text-5xl leading-tight sm:text-6xl">
            Want one?
            <br />
            <a href={MAILTO} className="break-all italic text-red u-link">
              {EMAIL}
            </a>
          </p>
          <p className="mt-6 max-w-xl text-muted">
            Tell me your business name and send a link to your Facebook page or listing if you have
            one. I usually reply within a day.
          </p>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-6 font-mono text-xs text-muted">
          <span>Made by me in Ulaanbaatar, 2026</span>
          <a className="u-link" href="/">
            turuu-dev.vercel.app
          </a>
        </div>
      </footer>
    </div>
  );
}
