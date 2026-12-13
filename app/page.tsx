import Image from "next/image";
import UbClock from "./UbClock";
import DemoCarousel from "./DemoCarousel";
import BeforeAfter from "./BeforeAfter";

const demos = [
  {
    slug: "rota",
    name: "Rota",
    what: "staff scheduling for cafés",
    alt: "Rota, a concept landing page for a café shift scheduling app",
    text: "Warm and friendly, for café owners who hate spreadsheets. The schedule in the hero is real HTML: press Approve and the shift swap happens. There's a price calculator too.",
  },
  {
    slug: "pingwell",
    name: "Pingwell",
    what: "uptime monitoring",
    alt: "Pingwell, a dark concept landing page for an uptime monitoring tool",
    text: "Dark and technical, for developers. Type any web address into the hero to see a test check run from six regions, and switch the pricing between monthly and yearly.",
  },
  {
    slug: "cuecard",
    name: "Cuecard",
    what: "IELTS speaking practice",
    alt: "Cuecard, a concept landing page for an IELTS speaking practice app",
    text: "Calm and editorial, for students. The cue card in the hero works: one minute to plan, two minutes to talk, then a new topic. I got band 8, so I know the test.",
  },
];

const EMAIL = "turuuzbi@gmail.com";
const GITHUB = "https://github.com/turuuzbi";

function Squiggle() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 18"
      preserveAspectRatio="none"
      className="absolute -bottom-2 left-0 h-3 w-full text-red"
    >
      <path
        d="M2 11 C 40 3, 70 16, 110 9 S 190 4, 230 10 S 280 13, 298 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Shot({
  src,
  alt,
  domain,
  href,
  height = 813,
}: {
  src: string;
  alt: string;
  domain: string;
  href?: string;
  height?: number;
}) {
  const frame = (
    <figure className="overflow-hidden rounded-md border border-ink/15 bg-white shadow-[0_1px_0_rgba(0,0,0,0.04),0_12px_30px_-18px_rgba(40,30,10,0.35)]">
      <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/60 px-3 py-1.5 font-mono text-[11px] text-muted">
        <span>{domain}</span>
        {href ? <span className="text-ink/80">open ↗</span> : null}
      </div>
      <Image
        src={src}
        alt={alt}
        width={1425}
        height={height}
        className="block h-auto w-full"
        sizes="(min-width: 1024px) 900px, 100vw"
      />
    </figure>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className="block transition-transform hover:-translate-y-0.5">
      {frame}
    </a>
  ) : (
    frame
  );
}

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
      <span className="text-red">{n}</span>&nbsp;&nbsp;{children}
    </p>
  );
}

const prices = [
  {
    name: "Landing page",
    price: "$350",
    note: "One page for a launch, a product or a waitlist. Fast, clean, and it works on phones.",
  },
  {
    name: "Small business site",
    price: "$800",
    note: "A few pages, a contact form, and a setup you can update without calling me.",
  },
  {
    name: "Web app",
    price: "from $2,000",
    note: "Accounts, a database, an admin panel. Basically what I built for Manga Yume, but for you.",
  },
  {
    name: "Keeping it running",
    price: "$50 / month",
    note: "Fixes, small changes, and me keeping an eye on it after launch.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-baseline justify-between px-6 pt-8 text-sm">
        <a href="#" className="font-serif text-2xl leading-none">
          Turuu <span className="text-muted">(Төрөө)</span>
        </a>
        <nav className="flex gap-5 text-muted">
          <a href="#work" className="hover:text-ink">work</a>
          <a href="#about" className="hidden hover:text-ink sm:inline">about</a>
          <a href="#prices" className="hover:text-ink">prices</a>
          <a href={`mailto:${EMAIL}`} className="text-ink u-link">email me</a>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* intro */}
        <section className="pb-20 pt-20 sm:pt-28">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Full-stack web developer, Ulaanbaatar, Mongolia
          </p>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] sm:text-7xl">
            Hi, I&apos;m Turuu. I build websites, and I run one that{" "}
            <span className="relative inline-block whitespace-nowrap">
              1,700 people
              <Squiggle />
            </span>{" "}
            read manga on.
          </h1>
          <div className="mt-10 grid gap-8 sm:grid-cols-[1.4fr_1fr]">
            <p className="max-w-xl text-lg leading-relaxed text-ink/80">
              Most of what I know I learned by shipping things: a manga site I built with my
              relative, an online store for a building materials shop here in UB, and a pile of
              side projects. Now I&apos;m taking on work from founders and small businesses abroad.
            </p>
            <div className="self-end text-sm leading-relaxed text-muted">
              <p className="flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-red" />
                <UbClock />
              </p>
              <p className="mt-2">
                Need a landing page, a business site or a small web app?{" "}
                <a href={`mailto:${EMAIL}`} className="text-ink u-link">
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>
        </section>

        {/* work */}
        <section id="work" className="border-t border-rule pt-14">
          <h2 className="font-serif text-4xl">Things I&apos;ve built</h2>

          {/* Manga Yume */}
          <article className="mt-12 grid gap-8 lg:grid-cols-[1fr_300px]">
            <BeforeAfter
              before={{
                src: "/work/manga-yume-may.jpg",
                alt: "Manga Yume home page in May 2026: a plain text hero with comic speed lines, thick black borders and mixed English and Mongolian labels",
                label: "May 2026",
              }}
              after={{
                src: "/work/manga-yume-now.jpg",
                alt: "Manga Yume home page today: a full-width banner from the series art, with Christmas decorations",
                label: "Today",
              }}
              domain="yumemanga.mn"
              href="https://yumemanga.mn"
            />
            <div>
              <Label n="01">My own project</Label>
              <h3 className="mt-3 font-serif text-3xl">Manga Yume</h3>
              <p className="mt-4 leading-relaxed text-ink/80">
                My relative translates manga into Mongolian, and I build and run the site she
                publishes on. It started as a page of chapters. Now it has accounts, comments on
                every chapter, bookmarks, ratings, a weekly release schedule, news posts and an
                admin panel so she can upload chapters without me.
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                Over <strong className="font-semibold text-ink">1,700 readers</strong> have signed
                up. Right now it&apos;s dressed up for Christmas.
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                Drag the line to see the home page from May next to today&apos;s. The May one is the
                old code from the repo, run again with today&apos;s series. I redesigned it in June:
                the series art leads instead of plain text, most of the English labels are gone, and
                the site changes its look with the seasons.
              </p>
              <p className="mt-5 font-mono text-xs text-muted">
                Next.js, Postgres + Prisma, Clerk, Cloudflare R2
              </p>
              <p className="mt-4 flex gap-4 text-sm">
                <a className="u-link" href="https://yumemanga.mn" target="_blank" rel="noreferrer">
                  Visit the site
                </a>
                <a className="u-link" href={`${GITHUB}/manga`} target="_blank" rel="noreferrer">
                  Code
                </a>
              </p>
            </div>
          </article>

          {/* Erka's */}
          <article className="mt-24 grid gap-8 lg:grid-cols-[300px_1fr]">
            <div>
              <Label n="02">Client work</Label>
              <h3 className="mt-3 font-serif text-3xl">Erka&apos;s Building Materials</h3>
              <p className="mt-4 leading-relaxed text-ink/80">
                An online store for a building materials shop in Ulaanbaatar, in Mongolian and
                English, with categories, search, a cart and a wishlist.
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                The hard part wasn&apos;t the code, it was the catalog. Around 1,000 products, most
                with no photos. So I set up a pipeline: shoot products in batches on a grid,
                crop them automatically, remove the backgrounds, rename each file by SKU, then
                import everything at once.
              </p>
              <p className="mt-4 text-sm">
                <a className="u-link" href="https://erkas-ecommerce.vercel.app" target="_blank" rel="noreferrer">
                  See the store
                </a>
              </p>
            </div>
            <Shot
              src="/work/erkas.jpg"
              alt="Erka's Building Materials store home page in Mongolian"
              domain="erkas-ecommerce.vercel.app"
              href="https://erkas-ecommerce.vercel.app"
              height={773}
            />
          </article>

          {/* Warrior */}
          <article className="mt-24 grid gap-8 lg:grid-cols-[1fr_300px]">
            <Shot
              src="/work/warrior.jpg"
              alt="Warrior Esports UB demo site with a dark hero and orange title"
              domain="warrioresport.vercel.app"
              href="https://warrioresport.vercel.app"
            />
            <div>
              <Label n="03">Demo for a local business</Label>
              <h3 className="mt-3 font-serif text-3xl">Warrior Esports UB</h3>
              <p className="mt-4 leading-relaxed text-ink/80">
                A site I made for a gaming center in UB to show them what theirs could look like.
                They let me use their photos. Zones, PC specs, prices, tournaments and a map, in
                Mongolian and English.
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                The title glitches. It&apos;s an esports place, I couldn&apos;t help it.
              </p>
            </div>
          </article>

          {/* smaller things */}
          <div className="mt-24 grid gap-12 sm:grid-cols-2">
            <article>
              <div className="mb-5 -rotate-1">
                <Shot
                  src="/work/photo-deck.jpg"
                  alt="Photo Deck app: turn your photos into a deck of cards"
                  domain="photo-card-zeta.vercel.app"
                  href="https://photo-card-zeta.vercel.app"
                />
              </div>
              <Label n="04">Side project</Label>
              <h3 className="mt-2 font-serif text-2xl">Photo Deck</h3>
              <p className="mt-2 leading-relaxed text-ink/80">
                Pick some photos and each one becomes a playing card. It gives you a PDF to print
                and glue onto a real deck.
              </p>
            </article>
            <article>
              <div className="mb-5 rotate-1">
                <Shot
                  src="/work/travely.jpg"
                  alt="Travely trip planning site with a forest photo"
                  domain="trip-murex-seven.vercel.app"
                  href="https://trip-murex-seven.vercel.app"
                />
              </div>
              <Label n="05">Team project</Label>
              <h3 className="mt-2 font-serif text-2xl">Travely</h3>
              <p className="mt-2 leading-relaxed text-ink/80">
                A group trip planner from Pinecone Academy, with sign-in, featured trips and custom
                trips. I led a team of three on it.
              </p>
            </article>
          </div>

          {/* Landing page demos */}
          <article className="mt-24">
            <div className="max-w-2xl">
              <Label n="06">Landing page demos</Label>
              <h3 className="mt-3 font-serif text-3xl">Three made-up products, three landing pages</h3>
              <p className="mt-4 leading-relaxed text-ink/80">
                None of these companies exist. I built them to show what a $350 launch page from me
                looks like, each in a different style. Every one has something you can actually use
                in the hero, and all three score 99 to 100 on Lighthouse.
              </p>
            </div>
            <div className="mt-8">
              <DemoCarousel
                labels={["Rota", "Pingwell", "Cuecard"]}
                slides={demos.map((d) => (
                  <div key={d.slug}>
                    <Shot src={`/work/${d.slug}.jpg`} alt={d.alt} domain={`turuu-dev.vercel.app/demos/${d.slug}`} href={`/demos/${d.slug}`} />
                    <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
                      <div className="max-w-2xl">
                        <h4 className="font-serif text-2xl">
                          {d.name} <span className="font-sans text-base text-muted">· {d.what}</span>
                        </h4>
                        <p className="mt-2 leading-relaxed text-ink/80">{d.text}</p>
                      </div>
                      <a className="u-link whitespace-nowrap" href={`/demos/${d.slug}`}>
                        Open {d.name}
                      </a>
                    </div>
                  </div>
                ))}
              />
            </div>
          </article>

          {/* Chronos */}
          <article className="mt-24 grid gap-8 lg:grid-cols-[1fr_300px]">
            <Shot
              src="/work/chronos.jpg"
              alt="Chronos demo: a day schedule for a physio clinic with three therapists and one booking open"
              domain="turuu-dev.vercel.app/demos/chronos"
              href="/demos/chronos"
            />
            <div>
              <Label n="07">Dashboard demo</Label>
              <h3 className="mt-3 font-serif text-3xl">Chronos</h3>
              <p className="mt-4 leading-relaxed text-ink/80">
                Chronos was the booking app I led at Pinecone. This is the admin side, rebuilt in
                English for a made-up physio clinic in Leeds, with a demo login and two months of
                fake bookings.
              </p>
              <p className="mt-4 leading-relaxed text-ink/80">
                It all works. Check someone in, mark a no-show, book a new patient into a free
                slot, then find them in Patients and Reports. It saves in your browser, so you
                can&apos;t break anything for the next person.
              </p>
              <a className="u-link mt-4 inline-block" href="/demos/chronos">
                Open Chronos
              </a>
            </div>
          </article>

          <p className="mt-14 text-ink/80">
            Also: a point-of-sale app for shop owners that I&apos;m working on now. Everything else is on{" "}
            <a className="u-link" href={GITHUB} target="_blank" rel="noreferrer">
              my GitHub
            </a>
            .
          </p>
        </section>

        {/* about */}
        <section id="about" className="mt-24 grid gap-10 border-t border-rule pt-14 lg:grid-cols-[260px_1fr]">
          <h2 className="font-serif text-4xl">A bit more about me</h2>
          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-ink/80">
              I started with games and stayed for the code. I went through Pinecone Academy&apos;s
              full-stack program in Ulaanbaatar, where I led a team of three across two projects,
              from the database schema to the deploy. Since then I&apos;ve been shipping my own
              things and building for local businesses.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              Mongolian is my first language and my English is IELTS 8, so you won&apos;t need a
              translator to work with me.
            </p>
            <dl className="mt-8 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-[120px_1fr]">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:pt-0.5">Stack</dt>
              <dd className="text-ink/80">Next.js, TypeScript, Prisma, PostgreSQL on Neon, Tailwind, Vercel</dd>
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:pt-0.5">Off the clock</dt>
              <dd className="text-ink/80">
                Riding my fixed gear around UB, building PCs, CS and Valorant, reading a lot of manga,
                and learning guitar.
              </dd>
            </dl>
            <p className="mt-8 text-ink/80">
              The longer, nerdier version of me, game hours included, lives on{" "}
              <a className="u-link" href="https://turuu-portfolio.vercel.app" target="_blank" rel="noreferrer">
                my other site
              </a>
              .
            </p>
          </div>
        </section>

        {/* prices */}
        <section id="prices" className="mt-24 border-t border-rule pt-14">
          <h2 className="font-serif text-4xl">Working with me</h2>
          <dl className="mt-10 divide-y divide-rule border-y border-rule">
            {prices.map((p) => (
              <div key={p.name} className="grid gap-2 py-5 sm:grid-cols-[220px_140px_1fr] sm:items-baseline">
                <dt className="font-serif text-2xl">{p.name}</dt>
                <dd className="font-mono text-sm text-red">{p.price}</dd>
                <dd className="text-ink/75">{p.note}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 grid gap-10 text-ink/80 sm:grid-cols-2">
            <p className="leading-relaxed">
              <span className="font-semibold text-ink">How it goes.</span> You tell me what you
              need, I send a quote and a rough plan. You pay half, I build and send you previews as
              I go, and you pay the rest when you&apos;re happy. The code is yours. I take USDC or a
              bank wire.
            </p>
            <p className="leading-relaxed">
              <span className="font-semibold text-ink">Time zones.</span> I&apos;m on UTC+8, so a
              lot of the work happens while you sleep. My evenings line up with London afternoons
              and New York mornings, which is when we can talk.
            </p>
          </div>
        </section>

        {/* contact */}
        <section className="mt-28 pb-24">
          <p className="font-serif text-5xl leading-tight sm:text-6xl">
            Got something to build?
            <br />
            <a href={`mailto:${EMAIL}`} className="break-all italic text-red u-link">
              {EMAIL}
            </a>
          </p>
          <p className="mt-6 text-muted">I usually reply within a day.</p>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 px-6 py-6 font-mono text-xs text-muted">
          <span>Made by me in Ulaanbaatar, 2026</span>
          <a className="u-link" href={GITHUB} target="_blank" rel="noreferrer">
            github.com/turuuzbi
          </a>
        </div>
      </footer>
    </div>
  );
}
