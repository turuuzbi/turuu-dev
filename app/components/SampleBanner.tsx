import Link from "next/link";

export default function SampleBanner({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`sticky top-0 z-50 flex items-center justify-center gap-3 px-4 py-2 text-center text-xs ${
        dark ? "bg-white text-[#0b0d12]" : "bg-[#0b0d12] text-white"
      }`}
    >
      <span>Sample landing page for a concept product, designed and built by Turuu.</span>
      <Link href="/#samples" className="font-semibold underline underline-offset-2">
        Back to portfolio
      </Link>
    </div>
  );
}
