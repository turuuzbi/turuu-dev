export function ConceptBar({ product, tone }: { product: string; tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <div
      className={`border-b px-5 py-2.5 text-center text-[13px] ${
        dark ? "border-white/10 bg-[#111] text-white/60" : "border-slate-200 bg-slate-50 text-slate-500"
      }`}
    >
      A concept for {product}&apos;s home page by{" "}
      <a href="https://turuu-dev.vercel.app" className={`underline underline-offset-4 ${dark ? "text-white/85" : "text-slate-800"}`}>
        Turuu
      </a>
      . Not made or endorsed by {product}, and the buttons go nowhere.
    </div>
  );
}
