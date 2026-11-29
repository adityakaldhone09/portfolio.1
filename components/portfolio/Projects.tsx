"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "@/config/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// Placeholder gradient for projects without images
const GRADIENTS = [
  "linear-gradient(135deg, #0ea5e9 0%, #6d28d9 100%)",
  "linear-gradient(135deg, #22d3ee 0%, #0ea5e9 100%)",
  "linear-gradient(135deg, #6d28d9 0%, #0ea5e9 100%)",
  "linear-gradient(135deg, #0369a1 0%, #22d3ee 100%)",
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null!);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" ref={ref} className="section" style={{ background: "var(--surface-1)" }}>
      <div className="container-main">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <motion.p variants={fadeUp} className="section-label">
            03. Projects
          </motion.p>

          <motion.h2 variants={fadeUp} className="section-heading">
            Things I&apos;ve Built
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-base mb-12"
            style={{ color: "var(--text-muted)", maxWidth: "520px" }}
          >
            A selection of projects spanning web development, security tooling, and developer utilities.
          </motion.p>

          {/* Featured projects grid */}
          <motion.div
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
          >
            {featured.map((project, i) => (
              <motion.article
                key={project.id}
                variants={fadeUp}
                className="card-dark overflow-hidden group cursor-pointer"
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
                aria-label={project.title}
              >
                {/* Project image / gradient header */}
                <div
                  className="h-44 relative overflow-hidden"
                  style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                >
                  {/* Overlay on hover */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center gap-4"
                    style={{ background: "rgba(3,5,9,0.7)" }}
                    animate={{ opacity: hoveredId === project.id ? 1 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-white/20 text-white hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-colors duration-200"
                        aria-label={`${project.title} GitHub repository`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-white/20 text-white hover:border-[var(--electric-blue)] hover:text-[var(--electric-blue)] transition-colors duration-200"
                        aria-label={`${project.title} live demo`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </motion.div>

                  {/* Category badge */}
                  <span
                    className="absolute top-3 left-3 text-xs font-mono px-2 py-1 rounded"
                    style={{
                      background: "rgba(3,5,9,0.7)",
                      color: "var(--cyber-cyan)",
                      border: "1px solid rgba(34,211,238,0.3)",
                      backdropFilter: "blur(4px)",
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3
                      className="font-semibold"
                      style={{ color: "var(--star-white)", fontFamily: "var(--font-display)" }}
                    >
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={16}
                      style={{
                        color: "var(--electric-blue)",
                        opacity: hoveredId === project.id ? 1 : 0,
                        transition: "opacity 0.2s",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}
                    />
                  </div>

                  <p className="text-sm mb-4" style={{ color: "var(--text-muted)", lineHeight: 1.65 }}>
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="skill-tag text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Other projects list */}
          {others.length > 0 && (
            <motion.div variants={fadeUp}>
              <h3
                className="text-sm font-mono uppercase tracking-widest mb-5"
                style={{ color: "var(--text-muted)" }}
              >
                Other noteworthy projects
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {others.map((project) => (
                  <motion.article
                    key={project.id}
                    variants={fadeUp}
                    className="card-dark p-5 group"
                    aria-label={project.title}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4
                        className="font-semibold text-sm"
                        style={{ color: "var(--star-white)", fontFamily: "var(--font-display)" }}
                      >
                        {project.title}
                      </h4>
                      <div className="flex gap-3">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            style={{ color: "var(--text-muted)" }}
                            className="hover:text-[var(--electric-blue)] transition-colors duration-200"
                          >
                            <Github size={15} />
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Live demo"
                            style={{ color: "var(--text-muted)" }}
                            className="hover:text-[var(--electric-blue)] transition-colors duration-200"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="text-xs mb-3" style={{ color: "var(--text-muted)", lineHeight: 1.65 }}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="skill-tag text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          )}

          {/* GitHub CTA */}
          <motion.div variants={fadeUp} className="mt-10 text-center">
            <a
              href="https://github.com/adityak"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex"
            >
              <Github size={16} />
              View all on GitHub
              <ExternalLink size={14} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
