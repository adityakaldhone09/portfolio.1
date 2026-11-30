import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <article className="column">
      <Link href="/#projects">← Back to projects</Link>
      <p className="eyebrow">{project.category}</p>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>
      <ul className="chips" aria-label="Project technologies and focus areas">
        {project.stack.map((item) => <li key={item} className="chip">{item}</li>)}
      </ul>
      <h2>Project details</h2>
      <ul className="points">
        {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
      <a className="btn btn-primary" href={project.href} target="_blank" rel="noreferrer">
        {project.linkLabel} ↗
      </a>
    </article>
  );
}
