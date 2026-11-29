"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Navbar from "@/components/ui/Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Contact from "./Contact";

interface PortfolioProps {
  visible: boolean;
}

export default function Portfolio({ visible }: PortfolioProps) {
  const rootRef = useRef<HTMLDivElement>(null!);

  // Animate the portfolio root in once the intro completes
  useEffect(() => {
    if (!rootRef.current) return;

    if (visible) {
      gsap.fromTo(
        rootRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.1 }
      );
    } else {
      gsap.set(rootRef.current, { opacity: 0 });
    }
  }, [visible]);

  return (
    <div
      ref={rootRef}
      className="portfolio-root"
      style={{ opacity: 0 }}
      aria-hidden={!visible}
    >
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
