import Link from "next/link";
import Header from "@/components/Header";
import Tunnel from "@/components/Tunnel";
import ProjectList from "@/components/ProjectList";
import TechStackShowcase from "@/components/tech-stack-showcase";
import { projects } from "@/data/projects";
import {
  about,
  certifications,
  contributions,
  education,
  links,
  location,
  objective,
  skills,
} from "@/data/site";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <section id="home" className="hero">
          <div className="hero-stage">
            <Tunnel />
            <div className="hero-copy">
              <p className="hero-kicker">AI ENGINEERING · FULL-STACK DEVELOPMENT · CYBERSECURITY</p>
              <h1>Aditya<span className="dot">.</span></h1>
              <p className="lede">
                Computer Science Engineering student building AI-powered products,
                full-stack applications, and intelligent systems.
              </p>
            </div>
            <div className="hero-bottom">
              <p className="scroll-hint">Scroll to explore the work ↓</p>
              <ul className="hero-list" aria-label="Featured projects">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link href={`/projects/${project.slug}`}>
                      {project.title}<span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="wrap narrow">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>About</h2>
            {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <div className="objective">
              <h3>Objective</h3>
              <p>{objective}</p>
            </div>
          </div>
        </section>

        <section id="skills" className="section alt">
          <div className="wrap">
            <p className="eyebrow">TOOLS & AREAS OF INTEREST</p>
            <h2>Skills</h2>
            <div className="skills-layout">
              <div className="skill-grid">
                {skills.map((group) => (
                  <div key={group.group}>
                    <h3>{group.group}</h3>
                    <ul className="chips">
                      {group.items.map((item) => <li key={item} className="chip">{item}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <TechStackShowcase />
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <p className="eyebrow">SELECTED WORK</p>
            <h2>Projects</h2>
            <ProjectList />
          </div>
        </section>

        <section id="contributions" className="section alt">
          <div className="wrap narrow">
            <p className="eyebrow">BUILDING & CONTRIBUTING</p>
            <h2>Project contributions</h2>
            <ul className="timeline">
              {contributions.map((item) => (
                <li key={item.label}>
                  <span className="years">{item.label}</span>
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="education" className="section">
          <div className="wrap narrow">
            <p className="eyebrow">ACADEMIC BACKGROUND</p>
            <h2>Education</h2>
            <ul className="timeline">
              {education.map((item) => (
                <li key={item.qualification}>
                  <span className="years">{item.period}</span>
                  <div>
                    <h3>{item.qualification}</h3>
                    <p>{item.institution}</p>
                    <p className="result">{item.result}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="certifications" className="section alt">
          <div className="wrap narrow">
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>Certification</h2>
            {certifications.map((certificate) => (
              <article className="certificate" key={certificate.name}>
                <h3>{certificate.name}</h3>
                <p className="issuer">{certificate.issuer}</p>
                <p>{certificate.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="wrap narrow">
            <p className="eyebrow">LET&apos;S CONNECT</p>
            <h2 className="big">Get in touch</h2>
            <p>
              For conversations about AI engineering, full-stack development,
              cybersecurity, collaborations, or opportunities, reach out.
            </p>
            <ul className="link-rows">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    download={"download" in link ? true : undefined}
                  >
                    <h3>{link.label}<span aria-hidden="true">↗</span></h3>
                    <p>{link.note}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="site-footer"><span>{location}</span><span>Aditya Kaldhone · {new Date().getFullYear()}</span></footer>
    </>
  );
}
