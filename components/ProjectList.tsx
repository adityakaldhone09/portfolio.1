import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";

export default function ProjectList() {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className={`project-card project-card-${index + 1}`} key={project.slug}>
          <div className="project-art" style={{ "--project-color": project.color, "--project-ink": project.ink } as CSSProperties} aria-hidden="true">
            <span className="project-art-index">{String(index + 1).padStart(2, "0")}</span>
            <span className="project-art-orbit orbit-a" /><span className="project-art-orbit orbit-b" />
            <strong>{project.title}</strong><small>{project.category}</small>
          </div>
          <div className="project-card-copy">
            <div className="project-card-top"><span>{project.category}</span><Link href={`/projects/${project.slug}`} aria-label={`Read about ${project.title}`}><ArrowUpRight size={18} aria-hidden="true" /></Link></div>
            <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
            {project.role && <p className="project-role">{project.role}</p>}
            <p>{project.summary}</p>
            {project.highlights.length > 0 && <ul className="project-highlights">{project.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>}
            <ul className="chips">{project.stack.map((technology) => <li className="chip" key={technology}>{technology}</li>)}</ul>
            {project.href && <a className="project-repo" href={project.href} target="_blank" rel="noreferrer">GitHub repository <ArrowUpRight size={14} aria-hidden="true" /></a>}
          </div>
        </article>
      ))}
    </div>
  );
}
