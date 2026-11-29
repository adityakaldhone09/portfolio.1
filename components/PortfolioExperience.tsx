"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Tunnel, { type TunnelHandle } from "@/components/Tunnel";
import type { Project } from "@/data/projects";
import { profile } from "@/data/site";

interface PortfolioExperienceProps {
  projects: Project[];
}

export default function PortfolioExperience({ projects }: PortfolioExperienceProps) {
  const journeyRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tunnelRef = useRef<TunnelHandle>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add(
      "(min-width: 861px) and (prefers-reduced-motion: no-preference)",
      () => {
        const trigger = ScrollTrigger.create({
          id: "aditya-portfolio-journey",
          trigger: journeyRef.current!,
          pin: stageRef.current!,
          start: "top top+=72",
          end: () => `+=${Math.max(1700, window.innerHeight * 2.25)}`,
          scrub: 0.85,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            tunnelRef.current?.setProgress(self.progress);
            stageRef.current?.style.setProperty(
              "--journey-progress",
              self.progress.toFixed(4),
            );
          },
          onRefresh: (self) => tunnelRef.current?.setProgress(self.progress),
          onLeave: () => tunnelRef.current?.setProgress(1),
          onLeaveBack: () => tunnelRef.current?.setProgress(0),
        });

        return () => trigger.kill();
      },
    );

    media.add("(max-width: 860px), (prefers-reduced-motion: reduce)", () => {
      // Mobile and reduced-motion visitors see a static, immediately usable hero.
      tunnelRef.current?.setProgress(0.12);
      return () => tunnelRef.current?.setProgress(0);
    });

    return () => media.revert();
  }, []);

  return (
    <section id="home" ref={journeyRef} className="hero-journey" aria-label="Portfolio introduction">
      <div ref={stageRef} className="hero">
        <Tunnel ref={tunnelRef} />
        <div className="hero-wash" aria-hidden="true" />

        <div className="hero-topline">
          <span className="eyebrow">COMPUTER SCIENCE / CYBERSECURITY</span>
          <a href="#about" className="skip-motion">Skip the motion <span aria-hidden="true">↘</span></a>
        </div>

        <div className="hero-copy">
          <span className="hero-kicker">HELLO, I&apos;M</span>
          <h1>Aditya<span className="dot">.</span></h1>
          <p className="lede">{profile.role.split(" · ").map((part, index) => (
            <span key={part}>{index > 0 && <><i aria-hidden="true"> · </i></>}{part}</span>
          ))}</p>
          <p className="hero-supporting">{profile.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a>
            <a className="text-link" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <div className="hero-list-wrap">
          <div className="hero-list-heading">
            <span>Selected work</span>
            <span className="hero-list-count">{String(projects.length).padStart(2, "0")} PROJECTS</span>
          </div>
          <ul className="hero-list">
            {projects.slice(0, 4).map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`}>
                  <span>{project.title}</span>
                  <span className="hero-list-arrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-bottomline" aria-hidden="true">
          <span>SCROLL TO MOVE THROUGH THE WORK</span>
          <span>01 / 03 <i /></span>
        </div>
      </div>
    </section>
  );
}
