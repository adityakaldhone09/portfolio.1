"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Trophy, Award, Code2 } from "lucide-react";
import { experience } from "@/config/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const TYPE_META = {
  work: { icon: Briefcase, color: "var(--electric-blue)", label: "Work" },
  achievement: { icon: Trophy, color: "var(--cyber-cyan)", label: "Achievement" },
  certification: { icon: Award, color: "#a78bfa", label: "Certification" },
  project: { icon: Code2, color: "var(--electric-blue)", label: "Project" },
};

export default function Experience() {
  const ref = useRef<HTMLElement>(null!);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="section" style={{ background: "var(--space-black)" }}>
      <div className="container-main">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p variants={fadeUp} className="section-label">
            04. Experience
          </motion.p>

          <motion.h2 variants={fadeUp} className="section-heading">
            Journey So Far
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-base mb-12"
            style={{ color: "var(--text-muted)", maxWidth: "520px" }}
          >
            Internships, achievements, certifications, and milestones along the way.
          </motion.p>

          {/* Timeline */}
          <motion.div variants={stagger} className="relative pl-8">
            {/* Vertical line */}
            <div
              className="absolute left-[1.1rem] top-2 bottom-2 w-px"
              style={{ background: "linear-gradient(to bottom, var(--electric-blue), transparent)" }}
              aria-hidden="true"
            />

            {experience.map((item, i) => {
              const meta = TYPE_META[item.type] ?? TYPE_META.work;
              const Icon = meta.icon;

              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="relative mb-8 last:mb-0"
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[0.65rem] top-5 w-3 h-3 rounded-full flex-shrink-0"
                    style={{
                      background: meta.color,
                      boxShadow: `0 0 10px ${meta.color}`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Card */}
                  <div className="card-dark p-5 ml-4">
                    <div className="flex items-start justify-between gap-4 flex-wrap mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0"
                          style={{ background: "var(--surface-3)", border: `1px solid ${meta.color}30` }}
                        >
                          <Icon size={15} style={{ color: meta.color }} />
                        </div>
                        <div>
                          <h3
                            className="font-semibold text-sm"
                            style={{ color: "var(--star-white)", fontFamily: "var(--font-display)" }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs" style={{ color: meta.color }}>
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span
                          className="text-xs font-mono px-2 py-0.5 rounded"
                          style={{
                            background: "var(--surface-3)",
                            color: "var(--text-muted)",
                            border: "1px solid var(--border-subtle)",
                          }}
                        >
                          {item.period}
                        </span>
                        <span
                          className="text-xs font-mono px-2 py-0.5 rounded"
                          style={{
                            color: meta.color,
                            border: `1px solid ${meta.color}40`,
                            background: `${meta.color}10`,
                          }}
                        >
                          {meta.label}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm mb-3" style={{ color: "var(--text-muted)", lineHeight: 1.65 }}>
                      {item.description}
                    </p>

                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span key={tag} className="skill-tag text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
