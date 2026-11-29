import Link from "next/link";
import Header from "@/components/Header";
import PortfolioExperience from "@/components/PortfolioExperience";
import TechStackShowcase from "@/components/tech-stack-showcase";
import { projects } from "@/data/projects";
import { about, education, experience, links, profile, skills } from "@/data/site";
import { GradientHeading } from "@/components/ui/gradient-heading";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <PortfolioExperience projects={projects} />

        <section id="about" className="section about-section">
          <div className="wrap narrow">
            <div className="section-kicker">A LITTLE CONTEXT</div>
            <h2>About me<span className="dot">.</span></h2>
            {about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p className="about-note">{profile.detail}</p>
          </div>
        </section>

        <section id="skills" className="section alt skills-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-kicker">TOOLS & INTERESTS</div>
                <GradientHeading>Things I build with<span className="dot">.</span></GradientHeading>
              </div>
              <p className="section-intro">
                A practical toolkit across interfaces, backend systems, AI experiments,
                and cybersecurity.
              </p>
            </div>

            <div className="skills-layout">
              <div className="skill-grid">
                {skills.map((group) => (
                  <div className="skill-group" key={group.group}>
                    <h3>{group.group}</h3>
                    <p>{group.note}</p>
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

        <section id="projects" className="section projects-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-kicker">SELECTED WORK</div>
                <h2>Projects<span className="dot">.</span></h2>
              </div>
              <p className="section-intro">
                A selection of products, experiments, and engineering work. Open a project
                to see its current overview and technology stack.
              </p>
            </div>

            <ul className="rows">
              {projects.map((project, index) => (
                <li key={project.slug} className="row">
                  <span className="row-index">0{index + 1}</span>
                  <div className="row-main">
                    <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
                    <p>{project.blurb}</p>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <ul className="chips row-stack">
                    {project.stack.map((technology) => (
                      <li key={technology} className="chip">{technology}</li>
                    ))}
                  </ul>
                  <Link className="row-arrow" href={`/projects/${project.slug}`} aria-label={`View ${project.title}`}>
                    ↗
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="experience" className="section alt experience-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <div className="section-kicker">THE PATH SO FAR</div>
                <h2>Experience & education<span className="dot">.</span></h2>
              </div>
              <p className="section-intro">
                The academic foundation and independent product work shaping my current focus.
              </p>
            </div>

            <div className="timeline-columns">
              <div>
                <h3 className="timeline-heading">Education</h3>
                <ul className="timeline">
                  {education.map((item) => (
                    <li key={item.title}>
                      <span className="years">{item.years}</span>
                      <div><h4>{item.title}</h4><p>{item.where}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="timeline-heading">Building</h3>
                <ul className="timeline">
                  {experience.map((item) => (
                    <li key={item.title}>
                      <span className="years">{item.years}</span>
                      <div><h4>{item.title}</h4><p>{item.where}</p></div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="wrap narrow">
            <div className="section-kicker">LET&apos;S CONNECT</div>
            <h2 className="big">Have something interesting in mind<span className="dot">?</span></h2>
            <p>
              I&apos;m open to conversations around engineering, cybersecurity, AI products,
              learning opportunities, and collaboration.
            </p>
            <ul className="link-rows">
              {links.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a href={link.href} target="_blank" rel="noreferrer">
                      <h3>{link.label}<span aria-hidden="true">↗</span></h3>
                      <p>{link.note}</p>
                    </a>
                  ) : (
                    <div className="contact-link-pending">
                      <h3>{link.label}<span aria-hidden="true">↗</span></h3>
                      <p>{link.note}</p>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>{profile.location}</span>
        <span>{profile.name} · 2026</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
