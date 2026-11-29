import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya K — Developer Portfolio",
  description:
    "Computer Science Engineering student and developer building digital experiences beyond boundaries. Specializing in full-stack web development, 3D graphics, and cybersecurity.",
  keywords: ["developer", "portfolio", "full-stack", "react", "next.js", "three.js", "cybersecurity"],
  authors: [{ name: "Aditya K" }],
  openGraph: {
    title: "Aditya K — Developer Portfolio",
    description: "Building digital experiences beyond boundaries.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#030509",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
