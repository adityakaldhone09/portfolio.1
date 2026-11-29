"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "@/components/ui/Navbar";
import Hero from "./Hero";
import About from "./About";
import Skills from "./Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Contact from "./Contact";

export default function Portfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-root">
        <a className="skip-link" href="#portfolio-details">
          Skip to portfolio details
        </a>
        <Navbar />
        <p className="draft-notice" role="note">
          Draft content: profile, projects, experience, skills, and contact details are unverified.
        </p>
        <main id="portfolio-details">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
      </div>
    </MotionConfig>
  );
}
