"use client";

import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { projects } from "@/config/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-title"
    >
      <div className="container-main">
        <div className="section-intro">
          <h2 id="projects-title" className="section-heading">
            Selected work
          </h2>
          <p>
            A collection of projects, experiments, and ideas brought to life.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => {
            const primaryLink = project.live || project.github;

            return (
              <article
                key={project.id}
                id={`project-${project.id}`}
                className="project-row"
                aria-labelledby={`project-title-${project.id}`}
              >
                <div className="project-row-meta">
                  <span>{project.category}</span>
                  {project.featured && <span>Featured</span>}
                </div>

                <div className="project-row-content">
                  <h3 id={`project-title-${project.id}`}>
                    {primaryLink ? (
                      <a
                        href={primaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.title}
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p>{project.description}</p>
                  <ul className="project-tags" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-links" aria-label={`${project.title} links`}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <Github size={17} aria-hidden="true" />
                      <span>Code</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
