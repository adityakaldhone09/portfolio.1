"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { personalInfo } from "@/config/portfolio";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null!);

  // Subtle mouse parallax on the background grid
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!bgRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      bgRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section
      id="home"
      className="hero-section gradient-mesh"
      aria-label="Introduction"
    >
      {/* Background grid */}
      <div
        ref={bgRef}
        className="hero-bg-grid"
        style={{ transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)", willChange: "transform" }}
        aria-hidden="true"
      />

      {/* Radial glow behind content */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 60%, rgba(14,165,233,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-main relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Greeting badge */}
          <motion.div variants={item}>
            <span
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest mb-6"
              style={{
                background: "var(--surface-3)",
                border: "1px solid var(--border-subtle)",
                color: "var(--cyber-cyan)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: "var(--cyber-cyan)",
                  boxShadow: "0 0 6px var(--cyber-cyan)",
                  animation: "glowPulse 2s ease-in-out infinite",
                }}
              />
              {personalInfo.availableForWork ? "Available for work" : "Currently busy"}
            </span>
          </motion.div>

          {/* Greeting */}
          <motion.p
            variants={item}
            className="font-mono text-sm uppercase tracking-widest mb-3"
            style={{ color: "var(--electric-blue)" }}
          >
            {personalInfo.greeting}
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={item}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.05]"
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--star-white)",
              letterSpacing: "-0.02em",
            }}
          >
            Building Digital{" "}
            <span
              style={{
                color: "var(--electric-blue)",
                textShadow: "0 0 40px rgba(14,165,233,0.4)",
              }}
            >
              Experiences
            </span>{" "}
            Beyond Boundaries.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={item}
            className="text-lg mb-4"
            style={{ color: "var(--text-secondary)", maxWidth: "520px" }}
          >
            {personalInfo.subtitle}
          </motion.p>

          {/* Bio */}
          <motion.p
            variants={item}
            className="text-base mb-10"
            style={{ color: "var(--text-muted)", maxWidth: "480px", lineHeight: 1.75 }}
          >
            {personalInfo.bio}
          </motion.p>

          {/* CTA buttons */}
          <motion.div variants={item} className="flex flex-wrap gap-4 mb-12">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-primary"
            >
              Explore My Work
              <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="btn-outline"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={item} className="flex items-center gap-5">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors duration-300"
              style={{ color: "var(--text-muted)" }}
              aria-label="GitHub profile"
            >
              <Github size={18} className="hover:text-[var(--electric-blue)]" style={{ transition: "color 200ms" }} />
              <span style={{ color: "var(--text-secondary)" }}>GitHub</span>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors duration-300"
              style={{ color: "var(--text-muted)" }}
              aria-label="LinkedIn profile"
            >
              <Linkedin size={18} className="hover:text-[var(--electric-blue)]" style={{ transition: "color 200ms" }} />
              <span style={{ color: "var(--text-secondary)" }}>LinkedIn</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 text-sm transition-colors duration-300"
              style={{ color: "var(--text-muted)" }}
              aria-label="Send email"
            >
              <Mail size={18} className="hover:text-[var(--electric-blue)]" style={{ transition: "color 200ms" }} />
              <span style={{ color: "var(--text-secondary)" }}>Email</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          aria-hidden="true"
        >
          <span
            className="text-xs font-mono uppercase tracking-widest"
            style={{ color: "var(--text-muted)" }}
          >
            Scroll
          </span>
          <div
            className="w-px h-10"
            style={{
              background: "linear-gradient(to bottom, var(--electric-blue), transparent)",
              animation: "glowPulse 2s ease-in-out infinite",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
}
