"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Portfolio from "@/components/portfolio/Portfolio";
import Loader from "@/components/ui/Loader";

// Load hyperspace dynamically — it uses WebGL so must be client-only
const HyperspaceIntro = dynamic(
  () => import("@/components/hyperspace/HyperspaceIntro"),
  { ssr: false, loading: () => <Loader /> }
);

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  const [showReplay, setShowReplay] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
    // Delay replay button appearance slightly
    setTimeout(() => setShowReplay(true), 1000);
  }, []);

  const handleReplay = useCallback(() => {
    setIntroComplete(false);
    setShowReplay(false);
    setReplayKey((k) => k + 1);
  }, []);

  return (
    <>
      {/* Portfolio is always rendered underneath — no secondary loading state */}
      <Portfolio visible={introComplete} />

      {/* Hyperspace intro layer — sits on top until transition completes */}
      {!introComplete && (
        <HyperspaceIntro key={replayKey} onComplete={handleIntroComplete} />
      )}

      {/* Replay button — floats in corner after intro completes */}
      {showReplay && introComplete && (
        <button
          onClick={handleReplay}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-medium)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:text-[var(--electric-blue)] hover:border-[var(--electric-blue)] transition-colors duration-300 text-sm font-mono backdrop-blur-sm"
          aria-label="Replay hyperspace intro"
          title="Replay hyperspace intro"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" suppressHydrationWarning>
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Replay
        </button>
      )}
    </>
  );
}
