import type { Metadata } from "next";
import Image from "next/image";
import { ConceptBar } from "../ConceptBar";

export const metadata: Metadata = {
  title: "Modeloop: control algorithms as block diagrams, shipped as C",
  description:
    "Design discrete-time control algorithms as block diagrams in your browser, simulate them, and generate C code for your microcontroller or a ROS 2 node.",
  robots: { index: false, follow: false },
};

const violet = "#5b4bd6";

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden>
      <circle cx="13" cy="13" r="11" fill="none" stroke={violet} strokeWidth="2.5" strokeDasharray="52 18" />
    </svg>
  );
}

export default function Modeloop() {
  return (
    <div
      className="min-h-screen bg-white text-slate-900"
      style={{
        backgroundImage:
          "linear-gradient(rgba(91,75,214,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(91,75,214,0.05) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      <ConceptBar product="Modeloop" tone="light" />

      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="flex items-center gap-2.5 text-[20px] font-semibold tracking-tight text-slate-700">
          <Mark /> Modeloop
        </span>
        <nav className="flex items-center gap-6 text-[14px] text-slate-600">
          <a href="#" className="hidden sm:inline">Examples</a>
          <a href="#" className="hidden sm:inline">Blog</a>
          <a href="#" className="rounded-lg px-4 py-2 font-medium text-white" style={{ background: violet }}>
            Open the editor
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 pb-16 pt-12 text-center sm:pt-20">
        <p className="mx-auto inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[13px] text-slate-600">
          A browser alternative to Simulink
        </p>
        <h1 className="mx-auto mt-6 max-w-4xl text-[40px] font-semibold leading-[1.08] tracking-tight sm:text-[60px]">
          Draw your control algorithm.<br className="hidden sm:block" /> <span style={{ color: violet }}>Get C code for the chip.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-[17px] leading-relaxed text-slate-600">
          Build discrete-time control as block diagrams, simulate it in the browser, then generate C for your
          microcontroller or a ROS 2 node. Your models are plain JSON, so they sit in Git next to your code.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#" className="rounded-lg px-6 py-3 text-[15px] font-medium text-white shadow-sm" style={{ background: violet }}>
            Open the editor, free
          </a>
          <a href="#" className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-[15px] font-medium text-slate-700">
            Try the moving-average example
          </a>
        </div>
        <ul className="mx-auto mt-8 flex max-w-2xl flex-wrap justify-center gap-x-6 gap-y-2 text-[14px] text-slate-500">
          <li>Nothing to install</li>
          <li>C code and ROS 2 nodes</li>
          <li>Models in readable JSON</li>
        </ul>

        <figure className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_30px_80px_-30px_rgba(40,30,120,0.35)]">
          <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="ml-3 font-mono text-[12px] text-slate-400">modeloop.app/examples/moving-average</span>
          </div>
          <Image
            src="/modeloop/editor.webp"
            alt="The Modeloop editor with a moving-average model: an input, two delay blocks, a sum, a divide by 3 and an output"
            width={1425}
            height={813}
            priority
            className="w-full"
          />
        </figure>
      </main>

      <section className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto max-w-6xl px-6 py-10 text-[14px] text-slate-500">
          <p className="text-slate-800">What changed from the live page</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-3 sm:gap-6">
            <li>A first visit explains what Modeloop does before it asks you to make a project.</li>
            <li>The editor and a working example are still one click away.</li>
            <li>The words are in the page&apos;s HTML, so search engines and link previews can read them.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
