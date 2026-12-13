import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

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
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
