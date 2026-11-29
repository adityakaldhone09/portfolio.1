// This single project catalogue drives the hero tunnel, project index, and
// dynamic project-detail routes. Keep summaries factual and expand case studies
// only when you have the real project details ready.
export type Project = {
  slug: string;
  title: string;
  blurb: string;
  category: string;
  stack: string[];
  color: string;
  ink: string;
  status?: "featured" | "prototype" | "experiment";
};

export const projects: Project[] = [
  {
    slug: "pragyan-ai",
    title: "Pragyan AI",
    blurb: "An AI-powered career-tech platform, developed as an end-to-end product.",
    category: "AI · Career technology",
    stack: ["Next.js", "Python", "LLM applications"],
    color: "#5b4fc7",
    ink: "#f7f6f2",
    status: "featured",
  },
  {
    slug: "orbital-api-gateway",
    title: "Orbital API Gateway",
    blurb: "A backend systems project built around Node.js, Redis, and Docker.",
    category: "Backend systems",
    stack: ["Node.js", "Redis", "Docker"],
    color: "#cdd9d1",
    ink: "#1f2a25",
    status: "prototype",
  },
  {
    slug: "devcollab",
    title: "DevCollab",
    blurb: "A developer-collaboration project exploring real-time communication.",
    category: "Developer tools",
    stack: ["Next.js", "WebRTC", "Node.js"],
    color: "#dcd8ea",
    ink: "#25223a",
    status: "prototype",
  },
  {
    slug: "cybersec-dashboard",
    title: "CyberSec Dashboard",
    blurb: "A security-focused dashboard project with a real-time web stack.",
    category: "Cybersecurity",
    stack: ["Next.js", "TypeScript", "WebSockets"],
    color: "#e7e4dd",
    ink: "#22211e",
    status: "prototype",
  },
  {
    slug: "neural-text-studio",
    title: "Neural Text Studio",
    blurb: "An NLP-focused text project built around Python experiments.",
    category: "AI · NLP",
    stack: ["Python", "NLP"],
    color: "#2a2d2c",
    ink: "#f1efe9",
    status: "experiment",
  },
];
