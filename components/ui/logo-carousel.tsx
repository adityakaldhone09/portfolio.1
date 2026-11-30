"use client";

import React, { useEffect, useMemo, useState, type SVGProps } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Logo {
  name: string;
  id: number | string;
  img?: React.ComponentType<SVGProps<SVGSVGElement>>;
}

interface LogoColumnProps {
  logos: Logo[];
  index: number;
  cycleInterval?: number;
}

interface LogoCarouselProps {
  columnCount?: number;
  logos: Logo[];
  cycleInterval?: number;
  className?: string;
}

/**
 * One calmly rotating technology mark. Unlike the original demo, this version
 * does not update React state every 100ms or randomly reshuffle on every render.
 */
export const LogoColumn = React.memo(function LogoColumn({
  logos,
  index,
  cycleInterval = 2600,
}: LogoColumnProps) {
  const [currentIndex, setCurrentIndex] = useState(index % Math.max(logos.length, 1));
  const reduceMotion = useReducedMotion();
  const currentLogo = logos[currentIndex];
  const CurrentLogo = currentLogo?.img;

  useEffect(() => {
    if (reduceMotion || logos.length < 2) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % logos.length);
    }, cycleInterval + index * 180);

    return () => window.clearInterval(timer);
  }, [cycleInterval, index, logos.length, reduceMotion]);

  if (!currentLogo) return null;

  return (
    <motion.div
      className="tech-logo-slot"
      role="group"
      aria-label={`${currentLogo.name} technology mark`}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: 0.45, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentLogo.id}
          className="tech-logo-content"
          initial={{ y: "18%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduceMotion ? undefined : { y: "-16%", opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.36, ease: "easeOut" }}
        >
          {CurrentLogo ? (
            <CurrentLogo className="tech-logo-mark" aria-hidden="true" focusable="false" />
          ) : (
            <span className="tech-logo-wordmark" aria-hidden="true">{currentLogo.name}</span>
          )}
          <span className="tech-logo-name">{currentLogo.name}</span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
});

export function LogoCarousel({
  columnCount = 3,
  logos,
  cycleInterval = 2600,
  className,
}: LogoCarouselProps) {
  const safeColumnCount = Math.max(1, Math.min(columnCount, logos.length || 1));
  const logoSets = useMemo(
    () =>
      Array.from({ length: safeColumnCount }, (_, columnIndex) =>
        logos.filter((_, logoIndex) => logoIndex % safeColumnCount === columnIndex),
      ).filter((column) => column.length > 0),
    [logos, safeColumnCount],
  );

  if (logos.length === 0) return null;

  return (
    <>
      <ul className="sr-only" aria-label="Technology stack">
        {logos.map((logo) => <li key={logo.id}>{logo.name}</li>)}
      </ul>
      <div
        className={cn("grid gap-3 tech-logo-animated", className)}
        style={{ gridTemplateColumns: `repeat(${logoSets.length}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {logoSets.map((column, index) => (
          <LogoColumn
            key={`tech-column-${index}`}
            logos={column}
            index={index}
            cycleInterval={cycleInterval}
          />
        ))}
      </div>
      <div
        className={cn("tech-logo-static-grid", className)}
        style={{
          "--tech-columns": safeColumnCount,
          "--tech-columns-mobile": Math.min(safeColumnCount, 2),
        } as React.CSSProperties}
        aria-hidden="true"
      >
        {logos.map((logo) => (
          <div className="tech-logo-static" key={logo.id}>
            {logo.img ? (
              <logo.img className="tech-logo-mark" focusable="false" />
            ) : (
              <span className="tech-logo-wordmark">{logo.name}</span>
            )}
            <span className="tech-logo-name">{logo.name}</span>
          </div>
        ))}
      </div>
    </>
  );
}
