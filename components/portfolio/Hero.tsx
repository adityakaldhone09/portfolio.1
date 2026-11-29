"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { personalInfo, projects } from "@/config/portfolio";

const TunnelGallery = dynamic(() => import("./TunnelGallery"), {
  ssr: false,
});

export default function Hero() {
  const section = useRef<HTMLElement | null>(null);

  return (
    <section
      id="home"
      ref={section}
      className="hero-section"
      aria-labelledby="hero-title"
    >
      <div className="gallery-sticky">
        <TunnelGallery scrollTarget={section} />

        <div className="hero-copy">
          <h1 id="hero-title">
            {personalInfo.firstName}
            <span className="hero-period">.</span>
          </h1>
          <p>{personalInfo.subtitle}</p>
        </div>

        <nav className="gallery-index" aria-label="Featured project shortcuts">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <a key={project.id} href={`#project-${project.id}`}>
                <span>{project.title}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
        </nav>

        <a className="gallery-scroll-cue" href="#about">
          <span>Scroll to explore</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
