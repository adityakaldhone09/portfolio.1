"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { createScene, initialState } from "@/lib/journeyScene";
import ClassicPortfolio from "@/components/ClassicPortfolio";
import Logo from "./Logo";
import HeroComposition from "@/components/portfolio/HeroComposition";
import { isWebGLAvailable } from "@/lib/webgl";

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  const router = useRouter();
  const host = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLElement>(null);
  const space = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const dash = useRef<HTMLElement>(null);
  const start = useRef<() => void>(() => {});
  start.current = () => router.push("/classic");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !isWebGLAvailable()) {
      router.replace("/classic");
      return;
    }
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const S = initialState();

    // Lenis: smooth inertial scroll, driven by GSAP's ticker and kept in sync with ScrollTrigger.
    const lenis = new Lenis({ lerp: 0.08 });
    lenis.stop();
    lenis.on("scroll", (l: Lenis) => { S.vel = l.velocity; ScrollTrigger.update(); });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Scroll timeline (10 units over 330vh): travel + spin, warp/stretch, unroll to the portfolio.
    const d = dash.current!;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: space.current, start: "top top", end: "bottom bottom", scrub: true },
      onUpdate: () => {
        const k = 1 - S.dashT;
        d.style.opacity = String(S.dashT);
        d.style.transform = `scale(${1 + 0.12 * k})`;
        d.style.clipPath = `inset(${30 * k}% ${22 * k}% round 12px)`;
        d.style.pointerEvents = S.dashT > 0.95 ? "auto" : "none";
        hint.current!.style.opacity = String(Math.max(0, 1 - tl.progress() * 40) * S.enter);
      },
    });
    tl.to(S, { travel: 1, duration: 7 }, 0)
      .to(S, { spin: 3, duration: 8.5, ease: "sine.out" }, 0)
      .to(S, { fov: 100, duration: 1.5, ease: "power2.in" }, 5.5)
      .to(S, { stretch: 1, duration: 3, ease: "power2.in" }, 6)
      .to(S, { unroll: 1, duration: 2, ease: "power2.inOut" }, 7.5)
      .to(S, { fov: 50, duration: 2, ease: "power2.out" }, 7.5)
      .to(S, { view: 1, duration: 2, ease: "power2.inOut" }, 7.7)
      .to(S, { dashT: 1, duration: 1, ease: "power1.inOut" }, 9);

    // Click "Portfolio": the sphere is born, the camera dives into its bore, scrolling unlocks.
    start.current = () => {
      gsap.timeline()
        .to(intro.current, { opacity: 0, duration: 0.5, onComplete: () => { intro.current!.style.pointerEvents = "none"; } })
        .to(S, { create: 1, duration: 1.6, ease: "back.out(1.3)" }, 0.2)
        .to(S, { enter: 1, duration: 2.4, ease: "power3.inOut" }, 1.6)
        .add(() => lenis.start(), "-=0.3");
    };

    let dead = false, cleanup = () => {};
    (async () => {
      const css = getComputedStyle(document.documentElement);
      const serif = css.getPropertyValue("--font-serif").trim() || "serif";
      const sans = css.getPropertyValue("--font-sans").trim() || "sans-serif";
      await Promise.all([document.fonts.load(`600 40px ${serif}`), document.fonts.load(`500 20px ${sans}`)]);
      if (dead) return;
      const scene = createScene(host.current!, S, serif, sans);
      gsap.ticker.add(scene.render);
      cleanup = () => { gsap.ticker.remove(scene.render); scene.dispose(); };
    })();

    return () => {
      dead = true;
      cleanup();
      tl.scrollTrigger?.kill(); tl.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [router]);

  return (
    <>
      <div ref={host} className="jcanvas" aria-hidden="true" />

      <section ref={intro} className="jintro">
        <div className="jintro-copy">
          <Logo />
          <p className="hero-specialty">AI engineering · RAG · Full-stack · Cybersecurity</p>
          <h1>Aditya<span className="dot">.</span></h1>
          <p className="lede">Computer Science Engineering student specializing in cybersecurity, building AI-powered systems, retrieval-augmented applications, and full-stack products.</p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary" onClick={() => start.current()}>Explore portfolio <span aria-hidden="true">↗</span></button>
            <a className="btn btn-outline" href="/resume.pdf" target="_blank" rel="noreferrer">View resume</a>
          </div>
          <a className="hero-email" href="mailto:adityakaldhone9@gmail.com">adityakaldhone9@gmail.com</a>
        </div>
        <HeroComposition />
        <dl className="jintro-facts">
          <div><dt>Education</dt><dd>B.Tech CSE · Cybersecurity</dd></div>
          <div><dt>CGPA</dt><dd>9.09</dd></div>
          <div><dt>Certification</dt><dd>Artificial Intelligence · IIT Ropar with Masai School</dd></div>
        </dl>
        <Link className="skip-motion" href="/classic">Skip the motion <span aria-hidden="true">↗</span></Link>
      </section>

      <div ref={hint} className="jhint">Scroll to travel</div>
      <div ref={space} className="jspace" />

      <section ref={dash} className="dash" aria-label="Portfolio">
        <div className="dash-scroll" data-lenis-prevent>
          <ClassicPortfolio />
        </div>
      </section>
    </>
  );
}
