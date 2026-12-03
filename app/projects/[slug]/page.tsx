import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article className="column">
      <Link href="/classic#projects">Back to projects</Link>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      {project.role && <p className="project-role">{project.role}</p>}
      <ul className="chips">{project.stack.map((s) => <li key={s} className="chip">{s}</li>)}</ul>
      {project.highlights.length > 0 && <><h2>What it does</h2><ul className="points">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul></>}
      {project.href && <a className="btn btn-primary" href={project.href} target="_blank" rel="noreferrer">View on GitHub</a>}
    </article>
  );
}
