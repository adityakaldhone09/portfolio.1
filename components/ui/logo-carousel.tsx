"use client";

import React, { useEffect, useMemo, useState, type SVGProps } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Logo {
  name: string;
  id: number | string;
  img: React.ComponentType<SVGProps<SVGSVGElement>>;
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
  const CurrentLogo = useMemo(() => currentLogo?.img, [currentLogo]);

  useEffect(() => {
    if (reduceMotion || logos.length < 2) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((previous) => (previous + 1) % logos.length);
    }, cycleInterval + index * 180);

    return () => window.clearInterval(timer);
  }, [cycleInterval, index, logos.length, reduceMotion]);

  if (!currentLogo || !CurrentLogo) return null;

  return (
    <motion.div
      className="tech-logo-slot"
      role="group"
      aria-label={`${currentLogo.name} technology mark`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: 0.45, ease: "easeOut" }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentLogo.id}
          className="tech-logo-content"
          initial={reduceMotion ? false : { y: "18%", opacity: 0, filter: "blur(7px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={reduceMotion ? undefined : { y: "-16%", opacity: 0, filter: "blur(6px)" }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 24,
            mass: 0.8,
            duration: 0.42,
          }}
        >
          <CurrentLogo className="tech-logo-mark" aria-hidden="true" focusable="false" />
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
    <div
      className={cn("grid gap-3", className)}
      style={{ gridTemplateColumns: `repeat(${logoSets.length}, minmax(0, 1fr))` }}
      aria-label="Technologies used in my projects"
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
  );
}
