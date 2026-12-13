import type { Metadata } from "next";
import CueCard from "./CueCard";

export const metadata: Metadata = {
  title: "Cuecard: IELTS Speaking Part 2 practice with a real timer",
  description:
    "Practice IELTS Speaking Part 2 the way the test runs it: one minute to plan, two minutes to talk, then check yourself against the four criteria. A concept demo by Turuu.",
  openGraph: {
    title: "Cuecard: practice IELTS Speaking Part 2 with a real timer",
    description: "A concept landing page for an IELTS speaking practice app, designed and built by Turuu.",
  },
};

const criteria = [
  {
    name: "Fluency and coherence",
    check: "Did you keep going for the full two minutes? Did your answer follow the points on the card?",
  },
  {
    name: "Lexical resource",
    check: "Did you use a few less common words, and a way to say something you didn't know the word for?",
  },
  {
    name: "Grammatical range and accuracy",
    check: "Did you mix tenses and longer sentences, without the same mistake coming back?",
  },
  {
    name: "Pronunciation",
    check: "Listening back, is every sentence clear the first time? Mark the words that weren't.",
  },
];

const faqs = [
  ["Is this the official IELTS test?", "No. Cuecard is a practice tool. It isn't connected to IELTS, the British Council, IDP or Cambridge."],
  ["Does it give me a band score?", "No, and be careful with apps that say they can. You check yourself against the same four criteria examiners use, and you can share a recording with a teacher."],
  ["Where do my recordings go?", "They stay on your phone unless you choose to share one. You can delete them any time."],
  ["What about Part 1 and Part 3?", "Part 3 follow-up questions come with every cue card on the Plus plan. Part 1 is coming next."],
];

function Logo() {
  return (
    <span className="flex items-center gap-2 font-serif text-2xl text-[#16163a]">
      <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6">
        <rect x="3" y="2" width="18" height="20" rx="4" fill="#2f2fb5" transform="rotate(-6 12 12)" />
        <rect x="7" y="8" width="10" height="2" rx="1" fill="#fff" transform="rotate(-6 12 12)" />
        <rect x="7" y="12" width="7" height="2" rx="1" fill="#ffd8c7" transform="rotate(-6 12 12)" />
      </svg>
      Cuecard
    </span>
  );
}

export default function CuecardPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#f6f5ff] font-sans text-[#16163a]">
      <div className="bg-[#2f2fb5] px-4 py-2 text-center text-xs text-white/90">
        Concept demo. Cuecard isn&apos;t a real product, it&apos;s a landing page I designed and built.{" "}
        <a href="/" className="font-semibold text-white underline underline-offset-2">
          Turuu&apos;s portfolio
        </a>
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="#top" aria-label="Cuecard home">
          <Logo />
        </a>
        <nav className="flex items-center gap-6 text-sm text-[#3a3a5e]">
          <a href="#how" className="hidden hover:text-[#16163a] sm:inline">How it works</a>
          <a href="#pricing" className="hidden hover:text-[#16163a] sm:inline">Pricing</a>
          <a href="#faq" className="hidden hover:text-[#16163a] sm:inline">FAQ</a>
          <a href="#try" className="rounded-full bg-[#16163a] px-4 py-2 font-semibold text-white hover:bg-[#2a2a5a]">
            Try a card
          </a>
        </nav>
      </header>

      <main id="top">
        <section id="try" className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-10 lg:grid-cols-[1fr_1.05fr] lg:pt-16">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#c2461f]">For IELTS Speaking, Part 2</p>
            <h1 className="mt-4 font-serif text-[3.2rem] leading-[0.98] sm:text-7xl">
              Practice the long turn with a real timer, <em className="text-[#2f2fb5]">not a friend with a stopwatch.</em>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#3a3a5e]">
              Part 2 is two minutes of talking on a topic you saw sixty seconds ago. Cuecard gives you a
              new card, runs the clock the way the test does, and helps you hear what to fix. Try a card now.
            </p>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#3a3a5e]">
              <li>✓ Works in your phone&apos;s browser</li>
              <li>✓ Records you while you talk</li>
              <li>✓ Free for 3 cards a day</li>
            </ul>
          </div>
          <CueCard />
        </section>

        <section id="how" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="max-w-xl font-serif text-5xl leading-tight">A practice session takes four minutes.</h2>
            <ol className="mt-14 grid gap-8 sm:grid-cols-3">
              {[
                ["1:00", "Plan", "Read the card and make notes. Cuecard gives you a box to type in, or use paper like the real test."],
                ["2:00", "Talk", "The clock runs and Cuecard records you. It stops you at two minutes, the way the examiner would."],
                ["1:00", "Listen back", "Play it back once and tick the four criteria below. Over a few weeks you'll see the same gaps close."],
              ].map(([time, title, text]) => (
                <li key={title} className="rounded-3xl bg-[#f6f5ff] p-7">
                  <p className="font-mono text-sm text-[#2f2fb5]">{time}</p>
                  <h3 className="mt-3 font-serif text-3xl">{title}</h3>
                  <p className="mt-3 leading-relaxed text-[#3a3a5e]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <h2 className="font-serif text-5xl leading-tight">Check yourself the way an examiner listens.</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-[#3a3a5e]">
                Examiners mark Speaking on four things. After each card, Cuecard asks you one plain
                question about each of them.
              </p>
            </div>
            <div className="divide-y divide-[#16163a]/10 border-y border-[#16163a]/10">
              {criteria.map((c, n) => (
                <div key={c.name} className="grid gap-2 py-6 sm:grid-cols-[2.5rem_1fr]">
                  <span className="font-serif text-3xl text-[#e8633a]">{n + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{c.name}</h3>
                    <p className="mt-1 leading-relaxed text-[#3a3a5e]">{c.check}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="bg-[#16163a] text-white">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <h2 className="font-serif text-5xl">Pricing</h2>
            <p className="mt-3 text-lg text-white/75">Most people practice hardest in the month before their test, so there&apos;s a plan for that.</p>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {[
                { name: "Free", price: "$0", note: "forever", items: ["3 cue cards a day", "Timer and recording", "Self-check after each card"] },
                { name: "Test month", price: "$15", note: "once, for 30 days", items: ["Every cue card", "Part 3 follow-up questions", "Saved recordings to compare"], hl: true },
                { name: "Plus", price: "$6", note: "a month", items: ["Everything in Test month", "For longer study plans", "Cancel any time"] },
              ].map((p) => (
                <div key={p.name} className={`rounded-3xl p-8 ${p.hl ? "bg-[#ffd8c7] text-[#16163a]" : "bg-white/[0.06] ring-1 ring-white/10"}`}>
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="mt-4 font-serif text-6xl">{p.price}</p>
                  <p className={`mt-1 text-sm ${p.hl ? "text-[#3a3a5e]" : "text-white/70"}`}>{p.note}</p>
                  <ul className={`mt-6 space-y-2.5 text-[15px] ${p.hl ? "text-[#26264a]" : "text-white/85"}`}>
                    {p.items.map((i) => (
                      <li key={i}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-5 py-24 lg:grid-cols-[1fr_1.6fr]">
          <h2 className="font-serif text-5xl">Questions</h2>
          <div className="divide-y divide-[#16163a]/10 border-y border-[#16163a]/10">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {q}
                  <span aria-hidden className="text-2xl leading-none text-[#2f2fb5] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-xl leading-relaxed text-[#3a3a5e]">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="px-5 pb-24">
          <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#2f2fb5] px-8 py-16 text-center text-white sm:px-16">
            <h2 className="mx-auto max-w-2xl font-serif text-5xl leading-tight sm:text-6xl">
              Two minutes a day adds up by test day.
            </h2>
            <a
              href="#try"
              className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2f2fb5] hover:bg-[#ffd8c7]"
            >
              Try a cue card now
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pb-10 text-sm text-[#4a4a6a]">
        <Logo />
        <p>
          A concept product designed and built by{" "}
          <a href="/" className="font-medium text-[#16163a] underline underline-offset-2">
            Turuu
          </a>
          , as a demo. Not connected to IELTS.
        </p>
      </footer>
    </div>
  );
}
