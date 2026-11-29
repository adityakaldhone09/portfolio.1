import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="project-page">
      <div className="project-page-top">
        <Link className="back-link" href="/#projects">← Back to selected work</Link>
        <span className="eyebrow">PROJECT / {project.category.toUpperCase()}</span>
      </div>

      <section
        className="project-cover"
        style={{ backgroundColor: project.color, color: project.ink }}
      >
        <span className="project-cover-label">ADITYA K · SELECTED WORK</span>
        <h1>{project.title}<span aria-hidden="true">.</span></h1>
        <p>{project.blurb}</p>
        <span className="project-cover-index">{String(projects.findIndex((item) => item.slug === slug) + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
      </section>

      <div className="project-detail-content">
        <section>
          <div className="section-kicker">OVERVIEW</div>
          <h2>About this project</h2>
          <p>{project.blurb}</p>
          <p className="project-placeholder-note">
            This project page is ready for its full case study. Add the actual problem,
            your role, important product decisions, architecture, challenges, and outcomes
            before publishing a detailed write-up.
          </p>
        </section>

        <section>
          <div className="section-kicker">TECHNOLOGY</div>
          <h2>Stack</h2>
          <ul className="chips project-stack">
            {project.stack.map((item) => <li key={item} className="chip">{item}</li>)}
          </ul>
        </section>

        <section className="case-study-checklist">
          <div className="section-kicker">CASE STUDY TO COMPLETE</div>
          <h2>What to document next</h2>
          <ul>
            <li>Problem statement and target users</li>
            <li>Your contribution and responsibilities</li>
            <li>System architecture and key features</li>
            <li>Technical challenges and trade-offs</li>
            <li>Verified results, screenshots, and project links</li>
          </ul>
        </section>

        <Link className="btn btn-primary" href="/#projects">Explore more projects ↗</Link>
      </div>
    </main>
  );
}
