// Source: your GitHub profile README and resume. Edit here; it drives the tunnel, the list and /projects/[slug].
export type Project = {
  slug: string;
  title: string; // GitHub project name
  repo?: string; // repo name under github.com/adityakaldhone09, when known
  href?: string;
  category: string;
  summary: string;
  role?: string;
  highlights: string[];
  stack: string[];
  color: string; // tunnel tile background (Frozen lake palette)
  ink: string; // tunnel tile text
};

const GH = "https://github.com/adityakaldhone09";

export const projects: Project[] = [
  {
    slug: "pragyan", title: "Pragyan", repo: "Pragyan-new", href: `${GH}/Pragyan-new`, category: "AI · Career guidance",
    summary: "AI-powered career guidance and skill development platform with an adaptive assessment engine.",
    role: "Product owner and lead engineer · Assessment engine",
    highlights: [
      "Assessment engine that uses adaptive logic to tailor each test.",
      "Automated query synthesis and response analysis with advanced AI models.",
      "Customized educational guidance and career recommendations built on embeddings.",
    ],
    stack: ["LLMs", "Embeddings", "Adaptive testing"], color: "#000080", ink: "#FFFAFA",
  },
  {
    slug: "alphanexus", title: "AlphaNexus", category: "Financial AI · Retrieval",
    summary: "Retrieves financial information with BM25 keyword search and pgvector semantic search, then merges ranked results with reciprocal rank fusion.",
    highlights: [
      "Hybrid RAG pipeline for financial questions.",
      "BM25 keyword search combined with pgvector semantic search.",
      "Results merged with reciprocal rank fusion (RRF).",
    ],
    stack: ["Hybrid RAG", "BM25", "pgvector", "RRF"], color: "#ADD8E6", ink: "#0c1230",
  },
  {
    slug: "shikshasetu", title: "ShikshaSetu", repo: "ShikshaSetu", href: `${GH}/ShikshaSetu`, category: "AI · Learning intelligence",
    summary: "AI-powered competency and learning intelligence platform. I led backend and contributed to the RAG pipeline.",
    role: "Backend lead",
    highlights: [
      "Led backend development in FastAPI and Python.",
      "Contributed to the RAG pipeline, performance optimization and critical bug fixes.",
      "Integrated document processing, semantic retrieval, AI-based question generation and quiz workflows.",
    ],
    stack: ["FastAPI", "Python", "RAG"], color: "#6D8196", ink: "#0c1230",
  },
  {
    slug: "shriram-automobiles", title: "Shriram Automobiles", category: "Full stack",
    summary: "Full-stack automotive platform with service management.",
    highlights: [],
    stack: ["Full stack"], color: "#E4EEF2", ink: "#0c1230",
  },
];
