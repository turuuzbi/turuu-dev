import type { Metadata } from "next";
import Image from "next/image";
import { ConceptBar } from "../ConceptBar";

export const metadata: Metadata = {
  title: "Prepco: weekly meal plans built around your training",
  description:
    "Prepco plans a week of meals for your training load, body and food preferences, and adjusts your macros as your training syncs. Join the waitlist or test the beta.",
  openGraph: {
    title: "Prepco: weekly meal plans built around your training",
    description: "Meal plans for runners and endurance athletes. Join the waitlist or test the beta.",
    images: ["/prepco/today.webp"],
  },
  robots: { index: false, follow: false },
};

const lime = "#e6eaa8";

export default function Prepco() {
  return (
    <div className="min-h-screen overflow-x-clip bg-black text-white">
      <ConceptBar product="Prepco" tone="dark" />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-[28px] font-extralight tracking-tight">
          prep<span style={{ color: lime }}>co</span>
        </span>
        <nav className="hidden gap-8 text-[15px] font-light text-white/75 sm:flex">
          <a href="#">How it works</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">For clubs</a>
        </nav>
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-6 md:grid-cols-[1.15fr_1fr] md:pt-10">
        <section>
          <p className="text-[13px] uppercase tracking-[0.3em] text-white/55">You train. We plan.</p>
          <h1 className="mt-5 text-[44px] font-extralight leading-[1.05] tracking-tight sm:text-[64px]">
            Weekly meal plans built around <span style={{ color: lime }}>your training.</span>
          </h1>
          <p className="mt-6 max-w-lg text-[17px] font-light leading-relaxed text-white/70">
            Prepco plans a week of meals for your training load, your body and the food you like. When your activity
            syncs, it adjusts your macros, so you eat right for the week you&apos;re actually having.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#"
              className="rounded-full px-7 py-3.5 text-[16px] text-black transition hover:brightness-95"
              style={{ background: lime }}
            >
              Join the waitlist
            </a>
            <a href="#" className="rounded-full border border-white/70 px-7 py-3.5 text-[16px] transition hover:bg-white/10">
              Test the beta
            </a>
          </div>
          <ul className="mt-10 grid max-w-lg gap-3 text-[15px] font-light text-white/65 sm:grid-cols-3">
            <li className="border-t border-white/15 pt-3">Built for runners and endurance athletes</li>
            <li className="border-t border-white/15 pt-3">Personal meals and macros</li>
            <li className="border-t border-white/15 pt-3">Beta on iPhone and Android</li>
          </ul>
        </section>

        <div className="relative mx-auto w-full max-w-[290px]">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 aspect-square w-[132%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: lime }}
          />
          <Image
            src="/prepco/today.webp"
            alt="The Prepco Today screen: calories eaten against the day's target, protein, carbs and fat, and today's meals"
            width={599}
            height={1304}
            priority
            className="relative w-full"
          />
        </div>
      </main>

      <section className="border-t border-white/10 bg-[#0b0b0b]">
        <div className="mx-auto max-w-6xl px-6 py-10 text-[14px] text-white/55">
          <p className="text-white/80">What changed from the live page</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-6">
            <li>The headline says what Prepco does, so a visitor knows in one line it&apos;s meal plans for training.</li>
            <li>All the text is in the page&apos;s HTML, so Google and link previews see it. Today they see a blank page.</li>
            <li>A real title, description and share image are set for search results and shared links.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
