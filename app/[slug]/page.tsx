import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { businesses, bySlug } from "@/lib/businesses";
import Icon from "../Icon";
import ContactForm from "./ContactForm";

export const dynamicParams = false;

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = bySlug(slug);
  if (!b) return {};
  return {
    title: `${b.name} (website demo)`,
    description: `A free website demo for ${b.name}, made by Turuu.`,
    robots: { index: false, follow: false },
  };
}

function Placeholder({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-stone-300 bg-white/60 p-6">
      <span className="inline-block rounded-full bg-stone-800 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-white">
        Placeholder
      </span>
      <p className="mt-3 font-semibold">{label}</p>
      <div className="mt-1 text-stone-600">{children}</div>
    </div>
  );
}

const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export default async function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = bySlug(slug);
  if (!b) notFound();

  const style = { "--accent": b.accent, "--accent-soft": b.accentSoft } as React.CSSProperties;

  return (
    <div style={style}>
      {/* Demo notice: always visible */}
      <div className="sticky top-0 z-20 bg-stone-900 px-4 py-2 text-center text-sm text-stone-100">
        Free demo made by Turuu for {b.name}, using its Stoke Council directory listing. Not an official site.
      </div>

      <header className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
        <a href="#top" className="text-lg font-semibold tracking-tight" style={{ color: b.accent }}>
          {b.name}
        </a>
        <nav className="hidden gap-6 text-sm font-medium text-stone-700 md:flex">
          <a href="#services">Services</a>
          <a href="#areas">Areas</a>
          <a href="#contact">Contact</a>
        </nav>
        <a
          href={tel(b.phone)}
          className="rounded-full px-4 py-2 text-sm font-semibold text-white"
          style={{ background: b.accent }}
        >
          Call {b.firstName}
        </a>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.4fr_1fr] md:pt-16">
          <div>
          <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: b.accent }}>
            {b.kind} · Stoke-on-Trent
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {b.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-stone-700">{b.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={tel(b.phone)}
              className="rounded-full px-6 py-3 text-base font-semibold text-white"
              style={{ background: b.accent }}
            >
              Call {b.phone}
            </a>
            <a href="#contact" className="rounded-full border-2 px-6 py-3 text-base font-semibold" style={{ borderColor: b.accent, color: b.accent }}>
              Send a message
            </a>
          </div>
          {b.languages && (
            <p className="mt-6 text-stone-600">
              Speaks <strong className="text-stone-900">{b.languages.join(", ")}</strong>
            </p>
          )}
          </div>
          <aside className="rounded-3xl p-6 md:p-8" style={{ background: b.accentSoft }} aria-label="At a glance">
            <p className="text-sm font-semibold uppercase tracking-widest" style={{ color: b.accent }}>At a glance</p>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="text-sm text-stone-600">Covers</dt>
                <dd className="mt-1 text-lg font-semibold">
                  {b.areas.slice(0, 3).join(", ")}
                  {b.areas.length > 3 ? ` and ${b.areas.length - 3} more` : ""}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-stone-600">Help with</dt>
                <dd className="mt-1 text-lg font-semibold">{b.services.slice(0, 3).map((s) => s.title).join(", ")}</dd>
              </div>
              <div>
                <dt className="text-sm text-stone-600">Background</dt>
                <dd className="mt-1 text-lg font-semibold">{b.trust[0]}</dd>
              </div>
            </dl>
          </aside>
        </section>

        {/* Services */}
        <section id="services" className="py-16" style={{ background: b.accentSoft }}>
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="text-3xl font-semibold tracking-tight">How {b.firstName} can help</h2>
            <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${b.services.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {b.services.map((s) => (
                <article key={s.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <div style={{ color: b.accent }}>
                    <Icon name={s.icon} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-stone-600">{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Trust + about */}
        <section className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Good to know</h2>
            <ul className="mt-6 space-y-3">
              {b.trust.map((t) => (
                <li key={t} className="flex gap-3 text-lg">
                  <span aria-hidden="true" className="mt-1 font-bold" style={{ color: b.accent }}>
                    ✓
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <Placeholder label={`A photo of ${b.firstName} and a few lines about you`}>
            [Your photo and a short introduction in your own words would go here.]
          </Placeholder>
        </section>

        {/* Areas */}
        <section id="areas" className="border-y border-stone-200 bg-white py-16">
          <div className="mx-auto max-w-5xl px-5">
            <h2 className="text-3xl font-semibold tracking-tight">Areas covered</h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {b.areas.map((a) => (
                <li key={a} className="rounded-full px-4 py-2 font-medium" style={{ background: b.accentSoft, color: b.accent }}>
                  {a}
                </li>
              ))}
            </ul>
            {b.areasNote && <p className="mt-4 text-stone-600">{b.areasNote.charAt(0).toUpperCase() + b.areasNote.slice(1)}.</p>}
          </div>
        </section>

        {/* Prices + reviews: placeholders */}
        <section className="mx-auto grid max-w-5xl gap-6 px-5 py-16 md:grid-cols-2">
          <Placeholder label="Prices">[Your hourly rate or prices for each service would go here.]</Placeholder>
          <Placeholder label="What clients say">[Two or three real reviews from your clients would go here.]</Placeholder>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16" style={{ background: b.accentSoft }}>
          <div className="mx-auto grid max-w-5xl gap-10 px-5 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Get in touch</h2>
              <p className="mt-4 text-lg text-stone-700">Call, email or send a message, and {b.firstName} will get back to you.</p>
              <dl className="mt-6 space-y-4 text-lg">
                <div>
                  <dt className="text-sm font-medium text-stone-500">Phone</dt>
                  <dd>
                    <a href={tel(b.phone)} className="font-semibold underline underline-offset-4">
                      {b.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-stone-500">Email</dt>
                  <dd className="break-all">
                    <a href={`mailto:${b.email}`} className="font-semibold underline underline-offset-4">
                      {b.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-stone-500">Contact</dt>
                  <dd className="font-semibold">{b.owner}</dd>
                </div>
              </dl>
            </div>
            <ContactForm firstName={b.firstName} />
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-5xl px-5 py-10 text-sm text-stone-500">
        <p>
          This is a free demo made by Turuu for {b.name}. All details come from its entry in Stoke-on-Trent City
          Council&apos;s Trusted Micro Providers directory (updated {b.listingUpdated}). Parts marked Placeholder are
          for you to fill in. Not an official site and not connected to the council.
        </p>
        <p className="mt-2">
          Made by <a href="https://turuu-dev.vercel.app" className="underline underline-offset-4">Turuu</a>
        </p>
      </footer>
    </div>
  );
}
