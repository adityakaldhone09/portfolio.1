"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { personalInfo } from "@/config/portfolio";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section detection
      const sections = NAV_LINKS.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const { top } = el.getBoundingClientRect();
          if (top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      setMenuOpen(false);
    },
    []
  );

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} role="navigation" aria-label="Main navigation">
      {/* Logo */}
      <a
        href="#home"
        onClick={(e) => handleNavClick(e, "#home")}
        className="text-[var(--star-white)] font-display font-bold text-lg tracking-wide hover:text-[var(--electric-blue)] transition-colors duration-300"
        style={{ fontFamily: "var(--font-display)" }}
        aria-label="Go to top"
      >
        <span style={{ color: "var(--electric-blue)" }}>A</span>
        {personalInfo.firstName.slice(1)}
        <span style={{ color: "var(--electric-blue)" }}>.</span>
      </a>

      {/* Desktop nav links */}
      <ul
        className="hidden md:flex items-center gap-1"
        role="list"
      >
        {NAV_LINKS.map(({ label, href }) => {
          const id = href.slice(1);
          const isActive = activeSection === id;
          return (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="relative px-3 py-2 text-sm transition-colors duration-300 rounded-md"
                style={{
                  color: isActive ? "var(--electric-blue)" : "var(--text-secondary)",
                  fontFamily: "var(--font-body)",
                }}
                aria-current={isActive ? "page" : undefined}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-2 -bottom-0.5 h-px"
                    style={{ background: "var(--electric-blue)" }}
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        onClick={(e) => handleNavClick(e, "#contact")}
        className="hidden md:inline-flex btn-primary text-sm py-2 px-4"
      >
        Get In Touch
      </a>

      {/* Mobile hamburger */}
      <button
        className="md:hidden flex flex-col gap-1.5 p-2 rounded focus:outline-none"
        onClick={() => setMenuOpen((v) => !v)}
        aria-expanded={menuOpen}
        aria-label="Toggle mobile menu"
        style={{ color: "var(--star-white)" }}
      >
        <span
          className="block w-5 h-0.5 transition-transform duration-300 origin-center"
          style={{
            background: "currentColor",
            transform: menuOpen ? "translateY(6px) rotate(45deg)" : "none",
          }}
        />
        <span
          className="block w-5 h-0.5 transition-opacity duration-300"
          style={{ background: "currentColor", opacity: menuOpen ? 0 : 1 }}
        />
        <span
          className="block w-5 h-0.5 transition-transform duration-300 origin-center"
          style={{
            background: "currentColor",
            transform: menuOpen ? "translateY(-6px) rotate(-45deg)" : "none",
          }}
        />
      </button>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 md:hidden"
            style={{
              background: "rgba(6, 12, 20, 0.97)",
              borderBottom: "1px solid var(--border-subtle)",
              backdropFilter: "blur(16px)",
            }}
          >
            <ul className="flex flex-col py-4 px-6 gap-1" role="list">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => handleNavClick(e, href)}
                    className="block py-3 text-sm border-b"
                    style={{
                      color: activeSection === href.slice(1) ? "var(--electric-blue)" : "var(--text-secondary)",
                      borderColor: "var(--border-subtle)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-4">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="btn-primary w-full justify-center"
                >
                  Get In Touch
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
