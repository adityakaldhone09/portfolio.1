"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import HyperspaceScene from "./HyperspaceScene";
import { hyperspace } from "@/config/portfolio";
import { isWebGLAvailable, prefersReducedMotion } from "@/lib/webgl";

interface HyperspaceIntroProps {
  onComplete: () => void;
}

const STATUS_LINES = [
  { text: "INITIALIZING SYSTEM...", delay: 0 },
  { text: "ESTABLISHING CONNECTION...", delay: 0.9 },
  { text: "LOADING UNIVERSE...", delay: 1.8 },
  { text: "WELCOME TO MY UNIVERSE", delay: 2.7 },
];

function getParticleTier(): "high" | "medium" | "low" {
  if (typeof window === "undefined") return "medium";
  const cores = navigator.hardwareConcurrency ?? 2;
  const mobile = /Mobi|Android/i.test(navigator.userAgent);
  if (mobile || cores <= 2) return "low";
  if (cores <= 4) return "medium";
  return "high";
}

// ---- Fallback for no-WebGL / reduced-motion ----
function NoWebGLFallback({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const t = setTimeout(onComplete, 800);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <div
      className="hyperspace-layer flex items-center justify-center"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-4">
        <div
          style={{
            width: "2px",
            height: "32px",
            background: "var(--electric-blue)",
            animation: "glowPulse 1.5s ease-in-out infinite",
          }}
        />
        <p className="intro-status-line">LOADING...</p>
      </div>
    </div>
  );
}

// ---- Full hyperspace intro ----
function HyperspaceMain({ onComplete }: HyperspaceIntroProps) {
  const stateProxy = useRef({
    speed: 0,
    streakFactor: 0,
    tunnelOpacity: 0,
    portalOpacity: 0,
    portalScale: 0.1,
    cameraZ: 10,
    fovTarget: 75,
    stage: 0,
    particleCount: hyperspace.particleCount.medium,
  });

  const [sceneState, setSceneState] = useState({ ...stateProxy.current });

  const layerRef = useRef<HTMLDivElement>(null!);
  const textLayerRef = useRef<HTMLDivElement>(null!);
  const flashRef = useRef<HTMLDivElement>(null!);
  const statusRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const headlineRef = useRef<HTMLHeadingElement>(null!);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const rafRef = useRef<number>(0);

  const syncState = useCallback(() => {
    setSceneState({ ...stateProxy.current });
    rafRef.current = requestAnimationFrame(syncState);
  }, []);

  useEffect(() => {
    const tier = getParticleTier();
    stateProxy.current.particleCount = hyperspace.particleCount[tier];

    rafRef.current = requestAnimationFrame(syncState);

    const p = stateProxy.current;

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(layerRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
          onComplete: onComplete,
        });
      },
    });

    timelineRef.current = tl;

    // Stage 0 — stationary
    tl.set(p, { stage: 0 });

    // Stage 1 — engine spin-up (1.2s)
    tl.to(
      p,
      {
        speed: 0.12,
        tunnelOpacity: 0.5,
        fovTarget: 78,
        duration: 1.2,
        ease: "power1.inOut",
        onStart: () => { p.stage = 1; },
      },
      1.2
    );

    // Headline fades in
    tl.fromTo(
      headlineRef.current,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
      1.8
    );

    // Stage 2 — acceleration (2.4s)
    tl.to(
      p,
      {
        speed: 0.65,
        streakFactor: 0.55,
        tunnelOpacity: 0.85,
        fovTarget: 85,
        cameraZ: 2,
        duration: 1.0,
        ease: "power2.inOut",
        onStart: () => { p.stage = 2; },
      },
      2.4
    );

    // Text layer fades out
    tl.to(textLayerRef.current, { opacity: 0, duration: 0.5, ease: "power2.in" }, 2.8);

    // Stage 3 — full hyperspace (3.4s)
    tl.to(
      p,
      {
        speed: 1.0,
        streakFactor: 1.0,
        tunnelOpacity: 1.0,
        portalOpacity: 0.6,
        portalScale: 0.9,
        fovTarget: 96,
        cameraZ: -20,
        duration: 1.0,
        ease: "power3.in",
        onStart: () => { p.stage = 3; },
      },
      3.4
    );

    // Stage 4 — portal approach (4.4s)
    tl.to(
      p,
      {
        speed: 1.6,
        portalOpacity: 1.0,
        portalScale: 2.8,
        fovTarget: 112,
        cameraZ: -85,
        duration: 0.6,
        ease: "power4.in",
        onStart: () => { p.stage = 4; },
      },
      4.4
    );

    // Stage 5 — flash exit (5.0s)
    tl.to(flashRef.current, { opacity: 1, duration: 0.22, ease: "power4.out" }, 5.0);
    tl.to(flashRef.current, { opacity: 0, duration: 0.4, ease: "power2.in" }, 5.22);
    tl.to(
      p,
      {
        speed: 0,
        tunnelOpacity: 0,
        portalOpacity: 0,
        duration: 0.5,
        ease: "power2.out",
        onStart: () => { p.stage = 5; },
      },
      5.0
    );

    return () => {
      cancelAnimationFrame(rafRef.current);
      tl.kill();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSkip = useCallback(() => {
    const tl = timelineRef.current;
    if (!tl) return;
    tl.seek(5.1);
    tl.timeScale(10);
  }, []);

  return (
    <div ref={layerRef} className="hyperspace-layer" aria-label="Hyperspace intro animation">
      {/* 3D WebGL scene */}
      <HyperspaceScene state={sceneState} />

      {/* Portal flash overlay */}
      <div
        ref={flashRef}
        className="portal-flash"
        style={{
          background:
            "radial-gradient(ellipse at center, #e0f2fe 0%, #0ea5e9 40%, #030509 100%)",
        }}
        aria-hidden="true"
      />

      {/* Status text overlay */}
      <div ref={textLayerRef} className="intro-text-layer" aria-hidden="true">
        <div className="flex flex-col items-center gap-4">
          {/* Pulsing loader bar */}
          <div className="mb-6">
            <div
              style={{
                width: "2px",
                height: "36px",
                background: "var(--electric-blue)",
                boxShadow: "var(--glow-blue)",
                animation: "glowPulse 1.5s ease-in-out infinite",
              }}
            />
          </div>

          {/* Status lines — fade in with CSS */}
          <div className="flex flex-col items-center gap-2">
            {STATUS_LINES.map(({ text, delay }, i) => (
              <span
                key={text}
                ref={(el) => { statusRefs.current[i] = el; }}
                className="intro-status-line"
                style={{
                  opacity: 0,
                  animation: `fadeIn 0.4s ease forwards ${delay + 0.2}s`,
                }}
              >
                {text}
              </span>
            ))}
          </div>

          {/* Headline — animated in by GSAP */}
          <h1
            ref={headlineRef}
            className="intro-headline mt-8"
            style={{ opacity: 0 }}
          >
            WELCOME TO MY{" "}
            <span style={{ color: "var(--electric-blue)" }}>UNIVERSE</span>
          </h1>
        </div>
      </div>

      {/* Skip intro button */}
      {hyperspace.skipable && (
        <button
          onClick={handleSkip}
          className="absolute bottom-8 right-8 z-20 text-xs font-mono uppercase tracking-widest px-4 py-2 rounded border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--star-white)] hover:border-[var(--border-medium)] transition-colors duration-300"
          aria-label="Skip intro"
        >
          Skip →
        </button>
      )}
    </div>
  );
}

// ---- Public export: chooses which experience to show ----
export default function HyperspaceIntro({ onComplete }: HyperspaceIntroProps) {
  const [canRender, setCanRender] = useState<boolean | null>(null);

  useEffect(() => {
    setCanRender(!prefersReducedMotion() && isWebGLAvailable());
  }, []);

  // Still hydrating
  if (canRender === null) return null;

  if (!canRender) {
    return <NoWebGLFallback onComplete={onComplete} />;
  }

  return <HyperspaceMain onComplete={onComplete} />;
}
