"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Github, Linkedin, ArrowUpRight, MapPin } from "lucide-react";
import { personalInfo } from "@/config/portfolio";

// Evaluated once at module load time — consistent between server and client
const CURRENT_YEAR = new Date().getFullYear();

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function Contact() {
  const ref = useRef<HTMLElement>(null!);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const links = [
    {
      label: "GitHub",
      icon: Github,
      href: personalInfo.github,
      description: "See my code",
      external: true,
    },
    {
      label: "LinkedIn",
      icon: Linkedin,
      href: personalInfo.linkedin,
      description: "Connect professionally",
      external: true,
    },
    {
      label: "Email",
      icon: Mail,
      href: `mailto:${personalInfo.email}`,
      description: personalInfo.email,
      external: false,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className="section"
      style={{ background: "var(--surface-1)" }}
    >
      <div className="container-main">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.p variants={fadeUp} className="section-label justify-center flex">
            05. Contact
          </motion.p>

          <motion.h2
            variants={fadeUp}
            className="section-heading text-4xl md:text-5xl mb-6"
          >
            Have an Interesting Idea?{" "}
            <span style={{ color: "var(--electric-blue)", display: "block" }}>
              Let&apos;s Build Something.
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-base mb-12"
            style={{ color: "var(--text-muted)", lineHeight: 1.75 }}
          >
            I&apos;m always open to discussing new projects, creative ideas, or opportunities
            to be part of something ambitious. My inbox is always open.
          </motion.p>

          {/* Primary CTA */}
          <motion.div variants={fadeUp} className="mb-12">
            <a
              href={`mailto:${personalInfo.email}`}
              className="btn-primary text-base py-4 px-8 inline-flex"
            >
              <Mail size={18} />
              Say Hello
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16"
          >
            {links.map(({ label, icon: Icon, href, description, external }) => (
              <motion.a
                key={label}
                variants={fadeUp}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="card-dark p-5 flex flex-col items-center gap-3 group"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{
                    background: "var(--surface-3)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: "var(--text-secondary)", transition: "color 300ms" }}
                    className="group-hover:text-[var(--electric-blue)]"
                  />
                </div>
                <p
                  className="font-semibold text-sm"
                  style={{ color: "var(--star-white)", fontFamily: "var(--font-display)" }}
                >
                  {label}
                </p>
                <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
                  {description}
                </p>
              </motion.a>
            ))}
          </motion.div>

          {/* Footer */}
          <motion.footer variants={fadeUp} className="border-t pt-8" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                <MapPin size={14} />
                {personalInfo.location}
              </div>

              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Designed and built by{" "}
                <span style={{ color: "var(--electric-blue)" }}>{personalInfo.name}</span>
                {" "}&mdash; {CURRENT_YEAR}
              </p>

              <div className="flex items-center gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  style={{ color: "var(--text-muted)" }}
                  className="hover:text-[var(--electric-blue)] transition-colors duration-200"
                >
                  <Github size={16} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  style={{ color: "var(--text-muted)" }}
                  className="hover:text-[var(--electric-blue)] transition-colors duration-200"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Email"
                  style={{ color: "var(--text-muted)" }}
                  className="hover:text-[var(--electric-blue)] transition-colors duration-200"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </motion.footer>
        </motion.div>
      </div>
    </section>
  );
}
