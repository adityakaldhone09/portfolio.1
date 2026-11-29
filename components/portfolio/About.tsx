"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Zap, Code2, Heart } from "lucide-react";
import { personalInfo, aboutMe } from "@/config/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function About() {
  const ref = useRef<HTMLElement>(null!);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section" style={{ background: "var(--surface-1)" }}>
      <div className="container-main">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section label */}
          <motion.p variants={fadeUp} className="section-label">
            01. About Me
          </motion.p>

          <motion.h2 variants={fadeUp} className="section-heading">
            Who I Am
          </motion.h2>

          {/* Two-column layout */}
          <div className="grid md:grid-cols-2 gap-12 mt-8">
            {/* Left — prose */}
            <motion.div variants={fadeUp} className="flex flex-col gap-6">
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
                {aboutMe.intro}
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
                {aboutMe.philosophy}
              </p>

              {/* Interests */}
              <div>
                <h3
                  className="text-sm font-mono uppercase tracking-widest mb-4"
                  style={{ color: "var(--electric-blue)" }}
                >
                  Areas of Interest
                </h3>
                <ul className="flex flex-col gap-2">
                  {aboutMe.interests.map((interest) => (
                    <li
                      key={interest}
                      className="flex items-center gap-3 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: "var(--electric-blue)" }}
                      />
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Right — info cards */}
            <motion.div variants={stagger} className="flex flex-col gap-4">
              {/* Education card */}
              {aboutMe.education.map((edu) => (
                <motion.div
                  key={edu.degree}
                  variants={fadeUp}
                  className="card-dark p-5 flex gap-4"
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "var(--surface-3)", border: "1px solid var(--border-subtle)" }}
                  >
                    <GraduationCap size={18} style={{ color: "var(--electric-blue)" }} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "var(--star-white)", fontFamily: "var(--font-display)" }}>
                      {edu.degree}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--electric-blue)" }}>
                      {edu.institution}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-muted)" }}>
                      {edu.year} · {edu.focus}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Quick stats */}
              <motion.div variants={fadeUp} className="card-dark p-5">
                <h3
                  className="text-xs font-mono uppercase tracking-widest mb-4"
                  style={{ color: "var(--text-muted)" }}
                >
                  Quick Stats
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Code2, label: "Languages", value: "7+" },
                    { icon: Zap, label: "Projects Built", value: "20+" },
                    { icon: Heart, label: "Open Source PRs", value: "50+" },
                    { icon: GraduationCap, label: "Certifications", value: "3" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <Icon size={14} style={{ color: "var(--electric-blue)" }} />
                        <span
                          className="text-xl font-bold"
                          style={{ color: "var(--star-white)", fontFamily: "var(--font-display)" }}
                        >
                          {value}
                        </span>
                      </div>
                      <span className="text-xs" style={{ color: "var(--text-muted)" }}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Location / status */}
              <motion.div
                variants={fadeUp}
                className="card-dark p-5 flex items-center gap-4"
              >
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{
                    background: "var(--cyber-cyan)",
                    boxShadow: "0 0 8px var(--cyber-cyan)",
                    animation: "glowPulse 2s ease-in-out infinite",
                  }}
                />
                <div>
                  <p className="text-sm font-semibold" style={{ color: "var(--star-white)" }}>
                    {personalInfo.availableForWork ? "Open to opportunities" : "Currently occupied"}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>
                    Based in {personalInfo.location}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
