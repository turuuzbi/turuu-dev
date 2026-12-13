import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Turuu | Landing pages and web apps for SaaS founders",
  description:
    "I design and build fast landing pages and web apps for SaaS founders in Next.js. Launch pages from $350, live in about a week.",
  openGraph: {
    title: "Turuu | Landing pages and web apps for SaaS founders",
    description:
      "Fast, clean Next.js landing pages and web apps. Launch pages from $350, live in about a week.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
