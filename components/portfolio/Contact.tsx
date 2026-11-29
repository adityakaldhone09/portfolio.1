"use client";

import { Github, Linkedin, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/config/portfolio";

const CURRENT_YEAR = new Date().getFullYear();

export default function Contact() {
  const hasEmail = Boolean(
    personalInfo.email &&
      !personalInfo.email.toLowerCase().includes("example.com"),
  );
  const links = [
    {
      label: "GitHub",
      icon: Github,
      href: personalInfo.github,
      description: "Projects and code",
    },
    {
      label: "LinkedIn",
      icon: Linkedin,
      href: personalInfo.linkedin,
      description: "Professional profile",
    },
    ...(hasEmail
      ? [
          {
            label: "Email",
            icon: Mail,
            href: `mailto:${personalInfo.email}`,
            description: personalInfo.email,
          },
        ]
      : []),
  ];

  return (
    <section
      id="contact"
      className="section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="container-main">
        <div className="contact-content">
          <h2 id="contact-title" className="section-heading">
            Get in touch
          </h2>
          <p>
            For a conversation about the work, a collaboration, or an opportunity,
            find me here.
          </p>

          <div className="contact-links">
            {links.map(({ label, icon: Icon, href, description }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                className="contact-link"
              >
                <Icon size={18} aria-hidden="true" />
                <span>
                  <strong>{label}</strong>
                  <small>{description}</small>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <footer className="site-footer">
          <span>
            <MapPin size={14} aria-hidden="true" />
            {personalInfo.location}
          </span>
          <span>
            {personalInfo.name} · {CURRENT_YEAR}
          </span>
        </footer>
      </div>
    </section>
  );
}
