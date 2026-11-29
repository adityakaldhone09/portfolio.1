"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { skills } from "@/config/portfolio";

const CATEGORY_ICONS: Record<string, string> = {
  "Programming Languages": "{ }",
  "Frontend Development": "⬡",
  "Backend Development": "⬢",
  "Databases": "⌗",
  "Cybersecurity": "⚿",
  "Developer Tools": "⚙",
  "Other Technologies": "◈",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const tagVariant = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
};

export default function Skills() {
  const ref = useRef<HTMLElement>(null!);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const categories = Object.keys(skills);
  const [active, setActive] = useState(categories[0]);

  const currentSkills = skills[active as keyof typeof skills] ?? [];

  return (
    <section id="skills" ref={ref} className="section" style={{ background: "var(--space-black)" }}>
      <div className="container-main">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p variants={fadeUp} className="section-label">
            02. Technical Skills
          </motion.p>

          <motion.h2 variants={fadeUp} className="section-heading">
            What I Work With
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-base mb-10"
            style={{ color: "var(--text-muted)", maxWidth: "520px" }}
          >
            A collection of languages, frameworks, and tools I&apos;ve used to build real projects.
          </motion.p>

          {/* Category tabs */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-2 mb-8"
            role="tablist"
            aria-label="Skill categories"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm transition-all duration-300"
                style={{
                  fontFamily: "var(--font-body)",
                  background: active === cat ? "var(--surface-3)" : "transparent",
                  color: active === cat ? "var(--electric-blue)" : "var(--text-muted)",
                  border: `1px solid ${active === cat ? "var(--border-medium)" : "var(--border-subtle)"}`,
                  boxShadow: active === cat ? "var(--glow-blue)" : "none",
                }}
              >
                <span
                  className="font-mono text-xs"
                  aria-hidden="true"
                  style={{ color: active === cat ? "var(--electric-blue)" : "var(--text-muted)" }}
                >
                  {CATEGORY_ICONS[cat] ?? "·"}
                </span>
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Skill tags panel */}
          <div
            className="card-dark p-6 min-h-[160px]"
            role="tabpanel"
            aria-label={`${active} skills`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                variants={stagger}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                className="flex flex-wrap gap-3"
              >
                {currentSkills.map((skill) => (
                  <motion.span key={skill} variants={tagVariant} className="skill-tag">
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Summary row */}
          <motion.div
            variants={fadeUp}
            className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {[
              { label: "Categories", value: categories.length.toString() },
              {
                label: "Total Technologies",
                value: `${Object.values(skills).flat().length}+`,
              },
              { label: "Primary Stack", value: "React · Next.js" },
              { label: "Specialization", value: "Full-Stack + Security" },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="card-dark p-4 text-center"
              >
                <p
                  className="text-lg font-bold"
                  style={{ color: "var(--electric-blue)", fontFamily: "var(--font-display)" }}
                >
                  {value}
                </p>
                <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
