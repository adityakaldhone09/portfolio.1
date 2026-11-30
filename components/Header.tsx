"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

const ids = ["home", "about", "skills", "projects", "contributions", "education", "certifications", "contact"];
const labels: Record<string, string> = {
  home: "Home",
  about: "About",
  skills: "Skills",
  projects: "Projects",
  contributions: "Contributions",
  education: "Education",
  certifications: "Certification",
  contact: "Contact",
};

export default function Header() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    elements.forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, []);

  return (
    <header className="site-header">
      <a href="#home" aria-label="Aditya Kaldhone, home"><Logo /></a>
      <button
        className="mobile-nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-navigation" className={menuOpen ? "is-open" : ""} aria-label="Primary">
        {ids.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {labels[id]}
          </a>
        ))}
      </nav>
      <a className="btn btn-primary" href="#contact">Get in touch</a>
    </header>
  );
}
