import Link from "next/link";
import { projects } from "@/data/projects";

export default function HeroComposition() {
  return (
    <div className="hero-composition" role="group" aria-label="Retrieval workflow and selected projects">
      <div className="composition-topline"><span>Applied AI systems</span><span>01 / 03</span></div>
      <div className="retrieval-map" aria-hidden="true">
        <div className="map-rail"><span /><span /><span /><span /></div>
        <div className="map-steps">
          <div className="map-step"><small>01</small><strong>Question</strong><span>intent + context</span></div>
          <div className="map-step is-active"><small>02</small><strong>Retrieve</strong><span>semantic + lexical</span></div>
          <div className="map-step"><small>03</small><strong>Ground</strong><span>ranked evidence</span></div>
          <div className="map-step"><small>04</small><strong>Respond</strong><span>useful next step</span></div>
        </div>
      </div>
      <div className="composition-projects">
        <span className="composition-caption">Work in this space</span>
        {projects.slice(0, 3).map((project, i) => (
          <Link href={`/projects/${project.slug}`} className="composition-project" key={project.slug}>
            <span className={`composition-index index-${i + 1}`}>0{i + 1}</span>
            <span><strong>{project.title}</strong><small>{project.category}</small></span>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
      <p className="composition-note">From information retrieval to practical software.</p>
    </div>
  );
}
