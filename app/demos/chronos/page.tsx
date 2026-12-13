import type { Metadata } from "next";
import ChronosApp from "./ChronosApp";

export const metadata: Metadata = {
  title: "Chronos: bookings dashboard for a small clinic",
  description:
    "A working demo of Chronos, a bookings dashboard for a small physio clinic: day schedule, patients, reports and new bookings, with made-up data. Built by Turuu.",
  openGraph: {
    title: "Chronos: bookings dashboard demo",
    description: "Sign in with the demo account and try the schedule, patients and reports. Built by Turuu.",
  },
};

export default function ChronosPage() {
  return (
    <div className="min-h-screen bg-[#f4f5f7] font-sans text-[#14181f]">
      <div className="bg-[#14181f] px-4 py-2 text-center text-xs text-white/80">
        Concept demo. Chronos is a booking app I led at Pinecone, rebuilt here in English with a made-up clinic and
        made-up patients.{" "}
        <a href="/" className="font-medium text-white underline underline-offset-2">
          Turuu&apos;s portfolio
        </a>
      </div>
      <ChronosApp />
    </div>
  );
}
