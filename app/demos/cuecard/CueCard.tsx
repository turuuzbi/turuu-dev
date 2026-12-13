"use client";

import { useEffect, useState } from "react";

const topics = [
  {
    title: "Describe a place you visited that you would like to go back to.",
    points: ["where it is", "when you went there", "what you did there", "and explain why you would like to go back"],
  },
  {
    title: "Describe a skill you learned that took a long time.",
    points: ["what the skill is", "when you started learning it", "how you learned it", "and explain why it took so long"],
  },
  {
    title: "Describe a person who gave you good advice.",
    points: ["who this person is", "what the advice was", "when they gave it to you", "and explain how it helped you"],
  },
  {
    title: "Describe a piece of technology you couldn't live without.",
    points: ["what it is", "when you got it", "how often you use it", "and explain why it matters so much to you"],
  },
  {
    title: "Describe a time you were very busy.",
    points: ["when it was", "what you had to do", "how you managed it", "and explain how you felt about it"],
  },
];

type Phase = "idle" | "prep" | "speak" | "done";
const LENGTH: Record<"prep" | "speak", number> = { prep: 60, speak: 120 };

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function CueCard() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [left, setLeft] = useState(60);

  useEffect(() => {
    if (phase !== "prep" && phase !== "speak") return;
    if (left === 0) {
      if (phase === "prep") {
        setPhase("speak");
        setLeft(LENGTH.speak);
      } else {
        setPhase("done");
      }
      return;
    }
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, left]);

  function start(p: "prep" | "speak") {
    setPhase(p);
    setLeft(LENGTH[p]);
  }

  function next() {
    setI((n) => (n + 1) % topics.length);
    setPhase("idle");
    setLeft(60);
  }

  const total = phase === "speak" ? LENGTH.speak : LENGTH.prep;
  const progress = phase === "idle" ? 0 : phase === "done" ? 1 : 1 - left / total;
  const r = 34;
  const circ = 2 * Math.PI * r;
  const topic = topics[i];

  return (
    <div className="relative min-w-0">
      <div className="absolute -right-3 -top-3 h-full w-full rotate-2 rounded-[28px] bg-[#ffd8c7]" aria-hidden />
      <div className="relative rounded-[28px] bg-white p-7 shadow-[0_30px_60px_-35px_rgba(40,40,120,0.45)] ring-1 ring-[#2f2fb5]/10 sm:p-9">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f2fb5]">Part 2 · Cue card {i + 1}</p>
            <h2 className="mt-3 font-serif text-[1.75rem] leading-tight text-[#16163a]">{topic.title}</h2>
          </div>
          <div className="relative h-20 w-20 shrink-0" aria-hidden>
            <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
              <circle cx="40" cy="40" r={r} fill="none" stroke="#ececf8" strokeWidth="6" />
              <circle
                cx="40"
                cy="40"
                r={r}
                fill="none"
                stroke={phase === "speak" ? "#e8633a" : "#2f2fb5"}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={circ * (1 - progress)}
                className="transition-[stroke-dashoffset] duration-1000 ease-linear"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-mono text-sm font-semibold text-[#16163a]">
              {phase === "done" ? "✓" : fmt(left)}
            </span>
          </div>
        </div>

        <p className="mt-5 text-sm text-[#4a4a6a]">You should say:</p>
        <ul className="mt-2 space-y-1.5 text-[15px] text-[#26264a]">
          {topic.points.map((p) => (
            <li key={p} className="flex gap-2">
              <span aria-hidden className="text-[#e8633a]">•</span>
              {p}
            </li>
          ))}
        </ul>

        <p aria-live="polite" className="mt-6 min-h-[1.5rem] text-sm font-medium text-[#2f2fb5]">
          {phase === "idle" && "You get one minute to make notes, then two minutes to talk."}
          {phase === "prep" && `Making notes. ${left} seconds left.`}
          {phase === "speak" && `Speak now. ${fmt(left)} to go. Keep going until the timer stops you.`}
          {phase === "done" && "Time. In a real session you'd listen back and tick the four criteria."}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {phase === "idle" && (
            <button type="button" onClick={() => start("prep")} className="rounded-full bg-[#2f2fb5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#25259a]">
              Start the 1 minute
            </button>
          )}
          {phase === "prep" && (
            <button type="button" onClick={() => start("speak")} className="rounded-full bg-[#e8633a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4552e]">
              I&apos;m ready, start talking
            </button>
          )}
          {(phase === "speak" || phase === "done") && (
            <button type="button" onClick={() => start("prep")} className="rounded-full bg-[#2f2fb5] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#25259a]">
              Try it again
            </button>
          )}
          <button type="button" onClick={next} className="rounded-full px-5 py-2.5 text-sm font-semibold text-[#2f2fb5] ring-1 ring-[#2f2fb5]/30 hover:bg-[#2f2fb5]/5">
            New topic
          </button>
        </div>
      </div>
    </div>
  );
}
