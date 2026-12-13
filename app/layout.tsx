import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import localFont from "next/font/local";
import "./globals.css";

// next/font sizes the fallback serif to match, so headings don't jump when the font loads.
const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  title: "Turuu, web developer in Ulaanbaatar",
  description:
    "I'm Turuu, a full-stack developer in Mongolia. I built and run Manga Yume (1,700+ readers) and make websites for small businesses. I'd like to build yours.",
  openGraph: {
    title: "Turuu, web developer in Ulaanbaatar",
    description:
      "I built and run Manga Yume (1,700+ readers) and make websites for small businesses. Landing pages from $350.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
