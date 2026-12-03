import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import ProjectList from "@/components/ProjectList";
import TechStack from "@/components/TechStack";
import HeroComposition from "@/components/portfolio/HeroComposition";
import { about, certifications, education, links } from "@/data/site";

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail };

export default function ClassicPortfolio() {
  return <div className="classic">
    <Header />
    <main>
      <section id="home" className="portfolio-hero">
        <div className="portfolio-hero-copy">
          <span className="identity-mark"><Logo /></span>
          <p className="hero-specialty">AI engineering · RAG · Full-stack · Cybersecurity</p>
          <h1>Aditya<span className="dot">.</span></h1>
          <p className="lede">I build AI-powered systems, retrieval-augmented applications, and full-stack products, grounded in computer science and security.</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">Explore projects <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a className="btn btn-outline" href="/resume.pdf" target="_blank" rel="noreferrer">View resume</a>
          </div>
          <a className="hero-email" href="mailto:adityakaldhone9@gmail.com">adityakaldhone9@gmail.com</a>
        </div>
        <HeroComposition />
        <dl className="hero-facts">
          <div><dt>Studying</dt><dd>B.Tech Computer Science Engineering (Cybersecurity)</dd></div>
          <div><dt>Academic record</dt><dd>CGPA 9.09</dd></div>
          <div><dt>Certification</dt><dd>Artificial Intelligence · IIT Ropar with Masai School</dd></div>
        </dl>
      </section>

      <section id="about" className="section">
        <div className="wrap about-layout">
          <div className="section-label">Profile</div>
          <div><h2>About</h2>{about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          <aside className="profile-note"><span>Based in</span><strong>Pune, India</strong><span>Focus</span><strong>Applied AI and secure software</strong></aside>
        </div>
      </section>

      <section id="projects" className="section projects-section">
        <div className="wrap">
          <div className="section-heading-row"><div><span className="section-label">Selected work</span><h2>Projects</h2></div><p>Systems built around information, learning, and useful decisions.</p></div>
          <ProjectList />
        </div>
      </section>

      <section id="skills" className="section alt">
        <div className="wrap">
          <div className="section-heading-row"><div><span className="section-label">Tools and methods</span><h2>Technology</h2></div><p>Grouped by how I apply them across projects and coursework.</p></div>
          <TechStack />
        </div>
      </section>

      <section id="education" className="section education-section">
        <div className="wrap education-layout">
          <div><span className="section-label">Learning</span><h2>Education</h2></div>
          <div>
            <ul className="timeline">{education.map((item) => <li key={item.title}><span className="years">{item.years}</span><div><h3>{item.title}</h3><p>{item.where}</p></div></li>)}</ul>
            <div className="certification"><span className="section-label">Certification</span>{certifications.map((item) => <article key={item.title}><p className="cert-issuer">{item.who}</p><h3>Certification in {item.title}</h3><p>{item.note}</p></article>)}</div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="wrap contact-layout">
          <div><span className="section-label">Contact</span><h2 className="big">Let&apos;s talk<br />engineering.</h2><p>Reach out about AI, software systems, or a project you&apos;re building.</p></div>
          <div className="contact-links">{links.map((item) => {
            const Icon = socialIcons[item.label as keyof typeof socialIcons];
            return <a href={item.href} key={item.label} target={item.label === "Email" ? undefined : "_blank"} rel={item.label === "Email" ? undefined : "noreferrer"}><Icon size={18} aria-hidden="true"/><span><strong>{item.label}</strong><small>{item.note}</small></span><ArrowUpRight size={16} aria-hidden="true"/></a>;
          })}
            <a href="/resume.pdf" target="_blank" rel="noreferrer"><ArrowUpRight size={18} aria-hidden="true"/><span><strong>Resume</strong><small>Open PDF</small></span><ArrowUpRight size={16} aria-hidden="true"/></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer">
      <a href="#home" className="footer-brand" aria-label="Back to top"><Logo /></a>
      <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#projects">Projects</a><a href="#skills">Skills</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
      <span>© {new Date().getFullYear()} Aditya Kaldhone</span>
      <a className="back-top" href="#home">Back to top <ArrowUp size={14} aria-hidden="true"/></a>
    </footer>
  </div>;
}
