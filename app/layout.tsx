import { ReticleDev } from './reticle-dev';
import type { Metadata } from "next";
import { Figtree, Newsreader } from "next/font/google";
import "./globals.css";

// Free stand-ins for Allo (sans) and Signifier (serif). Swap for your own licensed fonts later.
const sans = Figtree({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Aditya Kaldhone",
  description: "Aditya Kaldhone - Computer Science Engineering student focused on AI engineering, full-stack development, and cybersecurity.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{process.env.NODE_ENV === 'development' ? <ReticleDev /> : null}{children}</body>
    </html>
  );
}
