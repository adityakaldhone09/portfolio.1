"use client";

import type { SVGProps } from "react";
import { LogoCarousel, type Logo } from "@/components/ui/logo-carousel";

function makeTechMark(label: string, background: string, foreground = "#ffffff") {
  const Mark = (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" {...props}>
      <rect x="3" y="3" width="58" height="58" rx="15" fill={background} />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="700"
        fontSize={label.length > 2 ? "17" : "23"}
        letterSpacing="-1"
        fill={foreground}
      >
        {label}
      </text>
    </svg>
  );
  Mark.displayName = `${label}TechMark`;
  return Mark;
}

// Compact local lettermarks avoid unrelated demo brands and remote logo assets.
// They are visual labels, not official trademark artwork.
const techLogos: Logo[] = [
  { id: "react", name: "React", img: makeTechMark("Re", "#20232a", "#61dafb") },
  { id: "next", name: "Next.js", img: makeTechMark("N", "#111111") },
  { id: "typescript", name: "TypeScript", img: makeTechMark("TS", "#3178c6") },
  { id: "node", name: "Node.js", img: makeTechMark("JS", "#356b45") },
  { id: "python", name: "Python", img: makeTechMark("Py", "#306998") },
  { id: "three", name: "Three.js", img: makeTechMark("3D", "#222222") },
  { id: "redis", name: "Redis", img: makeTechMark("Re", "#a51f2b") },
  { id: "docker", name: "Docker", img: makeTechMark("Dk", "#2496ed") },
  { id: "websockets", name: "WebSockets", img: makeTechMark("WS", "#6250a4") },
  { id: "webrtc", name: "WebRTC", img: makeTechMark("RTC", "#315c83") },
  { id: "llm", name: "LLM apps", img: makeTechMark("AI", "#272727") },
  { id: "security", name: "Cybersecurity", img: makeTechMark("SEC", "#5b4fc7") },
];

export default function TechStackShowcase() {
  return (
    <div className="tech-showcase">
      <div className="tech-showcase-copy">
        <span className="eyebrow">THE TOOLKIT</span>
        <h3>Technologies behind the work.</h3>
        <p>
          A rotating snapshot of the tools and areas I currently use across
          frontend, backend, AI, and security projects.
        </p>
      </div>
      <LogoCarousel logos={techLogos} columnCount={3} cycleInterval={2800} />
      <p className="tech-showcase-footnote">
        The marks are compact labels; the names are the source of truth.
      </p>
    </div>
  );
}
