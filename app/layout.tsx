import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import "./globals.css";

const sans = Figtree({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Aditya K — Developer, CSE Student & Cybersecurity Enthusiast",
  description:
    "The portfolio of Aditya K: computer science engineering student exploring cybersecurity, AI, and end-to-end product development.",
  openGraph: {
    title: "Aditya K — Portfolio",
    description: "Cybersecurity, AI, and product engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
