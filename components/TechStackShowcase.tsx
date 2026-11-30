"use client";

import type { SVGProps } from "react";
import {
  siDocker,
  siFastapi,
  siGit,
  siGithub,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siTensorflow,
  siTypescript,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import { technologyStack } from "@/data/site";
import { LogoCarousel, type Logo } from "@/components/ui/logo-carousel";
import { GradientHeading } from "@/components/ui/gradient-heading";

const brandIcons = {
  Python: siPython,
  React: siReact,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  TypeScript: siTypescript,
  FastAPI: siFastapi,
  PyTorch: siPytorch,
  TensorFlow: siTensorflow,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Docker: siDocker,
  Git: siGit,
  GitHub: siGithub,
  Ollama: siOllama,
} satisfies Record<string, SimpleIcon>;

type BrandName = keyof typeof brandIcons;

function isBrandName(name: string): name is BrandName {
  return name in brandIcons;
}

function makeBrandMark(icon: SimpleIcon): Logo["img"] {
  return function BrandMark(props: SVGProps<SVGSVGElement>) {
    return (
      <svg
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <path fill={`#${icon.hex}`} d={icon.path} />
      </svg>
    );
  };
}

const techLogos: Logo[] = technologyStack.map((name) => ({
  id: name,
  name,
  img: isBrandName(name) ? makeBrandMark(brandIcons[name]) : undefined,
}));

export default function TechStackShowcase() {
  return (
    <div className="tech-showcase">
      <div className="tech-showcase-copy">
        <GradientHeading as="h3" className="tech-showcase-heading">
          The Technologies Behind My Work
        </GradientHeading>
        <p>
          Tools and technologies I use to build, experiment and engineer solutions.
        </p>
      </div>
      <LogoCarousel logos={techLogos} columnCount={3} cycleInterval={2800} />
    </div>
  );
}
