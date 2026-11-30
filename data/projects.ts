// Project information is drawn from the supplied resume and GitHub profile README.
export type Project = {
  slug: string;
  title: string;
  repo?: string;
  href: string;
  linkLabel: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
  color: string;
  ink: string;
};

const GH = "https://github.com/adityakaldhone09";
const REPOSITORIES = `${GH}?tab=repositories`;

export const projects: Project[] = [
  {
    slug: "pragyan",
    title: "Pragyan AI",
    repo: "Pragyan",
    href: `${GH}/Pragyan`,
    linkLabel: "View GitHub repository",
    category: "AI · Career guidance",
    summary:
      "AI-powered career guidance and skill development platform with an assessment engine designed to tailor tests and educational guidance.",
    highlights: [
      "Developed an assessment engine that uses adaptive logic to tailor tests.",
      "Orchestrated automated query synthesis and response analysis using AI models.",
      "Generated customized educational guidance; the GitHub profile also identifies career recommendation, assessment, and embeddings as project focus areas.",
    ],
    stack: ["AI models", "Adaptive assessment", "Embeddings"],
    color: "#000080",
    ink: "#FFFAFA",
  },
  {
    slug: "shikshasetu",
    title: "ShikshaSetu",
    href: REPOSITORIES,
    linkLabel: "Browse GitHub repositories",
    category: "AI · Learning intelligence",
    summary:
      "AI-powered competency and learning intelligence platform. Contributed to backend development and the RAG pipeline using FastAPI and Python.",
    highlights: [
      "Led backend development and contributed to RAG pipeline implementation.",
      "Worked on performance optimization and critical bug fixing.",
      "Integrated document processing, semantic retrieval, AI-based question generation, and quiz workflows using FastAPI and Python.",
    ],
    stack: ["FastAPI", "Python", "RAG", "Semantic retrieval"],
    color: "#6D8196",
    ink: "#0c1230",
  },
  {
    slug: "alphanexus",
    title: "AlphaNexus",
    href: REPOSITORIES,
    linkLabel: "Browse GitHub repositories",
    category: "Financial AI · Hybrid RAG",
    summary:
      "Financial AI project focused on hybrid retrieval using BM25 keyword search, pgvector semantic search, and reciprocal rank fusion (RRF).",
    highlights: [
      "Combines BM25 keyword search with pgvector semantic retrieval.",
      "Uses reciprocal rank fusion (RRF) to merge retrieval results.",
    ],
    stack: ["Financial AI", "BM25", "pgvector", "RRF", "Hybrid RAG"],
    color: "#ADD8E6",
    ink: "#0c1230",
  },
  {
    slug: "shriram-automobiles",
    title: "Shriram Automobiles",
    repo: "shriramautomobiles",
    href: `${GH}/shriramautomobiles`,
    linkLabel: "View GitHub repository",
    category: "Full stack · Automotive",
    summary:
      "Full-stack automotive platform with a focus on service management workflows.",
    highlights: [
      "Full-stack automotive platform.",
      "Includes service management workflows.",
    ],
    stack: ["Full-stack development", "Automotive platform", "Service management"],
    color: "#E4EEF2",
    ink: "#0c1230",
  },
];
