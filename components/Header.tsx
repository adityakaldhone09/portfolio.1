"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";

const ids = ["about", "projects", "skills", "education", "contact"];

export default function Header() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="site-header">
      <a href="#home" aria-label="Aditya Kaldhone, home"><Logo /></a>
      <button
        ref={toggleRef}
        className="mobile-nav-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? "Close" : "Menu"}
      </button>
      <nav id="primary-navigation" className={menuOpen ? "is-open" : ""} aria-label="Primary" onKeyDown={(event) => event.key === "Escape" && closeMenu()}>
        {ids.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            onClick={closeMenu}
          >
            {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
      <a className="header-resume btn btn-primary" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
    </header>
  );
}
