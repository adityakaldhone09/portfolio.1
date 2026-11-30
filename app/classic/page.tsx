import Link from "next/link";
import Header from "@/components/Header";
import Tunnel from "@/components/Tunnel";
import ProjectList from "@/components/ProjectList";
import { projects } from "@/data/projects";
import { about, skills, education, certifications, contributions, links, location } from "@/data/site";
import TechStackShowcase from "@/components/TechStackShowcase";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section id="home" className="hero">
          <Tunnel />
          <div className="hero-copy">
            <h1>Aditya<span className="dot">.</span></h1>
            <p className="lede">Computer Science Engineering student in cybersecurity, building AI, RAG and full-stack products.</p>
          </div>
          <ul className="hero-list">
            {projects.map((p) => (
              <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.title}<span aria-hidden="true">↗</span></Link></li>
            ))}
          </ul>
        </section>

        <section id="about" className="section">
          <div className="wrap narrow">
            <h2>About</h2>
            {about.map((t) => <p key={t}>{t}</p>)}
          </div>
        </section>

        <section id="skills" className="section alt">
          <div className="wrap">
            <h2>Skills</h2>
            <div className="skill-grid">
              {skills.map((s) => (
                <div key={s.group}>
                  <h3>{s.group}</h3>
                  <ul className="chips">{s.items.map((i) => <li key={i} className="chip">{i}</li>)}</ul>
                </div>
              ))}
            </div>
            <TechStackShowcase />
          </div>
        </section>

        <section id="projects" className="section">
          <div className="wrap">
            <h2>Projects</h2>
            <ProjectList />
          </div>
        </section>

        <section id="contributions" className="section alt">
          <div className="wrap">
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
            <h2>Education</h2>
            <ul className="timeline">
              {education.map((item) => (
                <li key={item.qualification}>
                  <span className="years">{item.period}</span>
                  <div><h3>{item.qualification}</h3><p>{item.institution}</p><p>{item.result}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="certifications" className="section alt">
          <div className="wrap narrow">
            <h2>Certification</h2>
            {certifications.map((certificate) => (
              <article className="certificate" key={certificate.name}>
                <h3>{certificate.name}</h3>
                <p>{certificate.issuer}</p>
                <p>{certificate.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="wrap narrow">
            <h2 className="big">Get in touch</h2>
            <p>For a conversation about the work, a collaboration, or an opportunity, find me here.</p>
            <ul className="link-rows">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    <h3>{l.label}<span aria-hidden="true">↗</span></h3>
                    <p>{l.note}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="site-footer"><span>{location}</span><span>Aditya Kaldhone · 2026</span></footer>
    </>
  );
}
