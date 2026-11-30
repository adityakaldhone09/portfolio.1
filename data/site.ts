// Personal details sourced from the supplied resume and GitHub profile README.
export const objective =
  "To apply my knowledge of Artificial Intelligence, Full-Stack Development, and Cybersecurity to build impactful software solutions while continuously improving my technical and problem-solving skills through real-world challenges.";

export const about = [
  "I'm Aditya Kaldhone, a B.Tech Computer Science Engineering student specializing in Cybersecurity at G H Raisoni College of Engineering and Management.",
  "My interests include AI engineering, LLMs and retrieval-augmented generation, full-stack development, and cybersecurity. I enjoy building intelligent systems and the software that supports them.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming languages", items: ["C++", "C", "Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { group: "Web development", items: ["HTML5", "CSS3", "React.js", "Node.js", "Express.js", "Next.js", "Vite", "TypeScript", "Tailwind CSS", "FastAPI"] },
  { group: "AI and machine learning", items: ["Machine Learning", "Deep Learning", "LLMs", "RAG", "Prompt Engineering", "NLP", "Reinforcement Learning"] },
  { group: "Python libraries", items: ["NumPy", "Pandas", "Matplotlib", "OpenCV", "PyTorch", "TensorFlow"] },
  { group: "Developer tools and platforms", items: ["Git", "GitHub", "VS Code", "Google Colab", "Ollama", "Docker", "Linux"] },
  { group: "Data and retrieval", items: ["PostgreSQL", "pgvector", "MongoDB", "Supabase", "Redis", "SQLAlchemy", "Prisma", "BM25", "RRF"] },
  { group: "Core computer science", items: ["Data Structures & Algorithms", "OOP", "Operating Systems", "Computer Networks"] },
  { group: "Cybersecurity topics", items: ["Network Security", "Web Security", "Threat Intelligence"] },
];

export const technologyStack = [
  "Python",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "FastAPI",
  "PyTorch",
  "TensorFlow",
  "NLP",
  "LLMs",
  "PostgreSQL",
  "pgvector",
  "MongoDB",
  "Redis",
  "Docker",
  "Git",
  "GitHub",
  "Ollama",
] as const;

// These are project contributions, not employment roles.
export const contributions = [
  {
    label: "Pragyan AI",
    title: "Assessment engine development",
    description:
      "Developed an intelligent evaluation system using adaptive logic to tailor tests, automated query synthesis, response analysis, and customized educational guidance using AI models.",
  },
  {
    label: "ShikshaSetu",
    title: "Backend and RAG pipeline",
    description:
      "Led backend development and contributed to RAG pipeline implementation, performance optimization, and bug fixing. The platform integrates document processing, semantic retrieval, AI-based question generation, and quiz workflows using FastAPI and Python.",
  },
];

export const education = [
  {
    qualification: "B.Tech - Computer Science Engineering (Cybersecurity)",
    institution: "G H Raisoni College of Engineering and Management",
    period: "2024-2028",
    result: "CGPA 9.09",
  },
  {
    qualification: "Class XII",
    institution: "Sanjay Ghodawat Junior College",
    period: "2024",
    result: "81.17%",
  },
];

export const certifications = [
  {
    name: "Certification in Artificial Intelligence",
    issuer: "IIT Ropar · Masai School",
    description:
      "Covered Machine Learning, Deep Learning, Neural Networks, Computer Vision, Natural Language Processing, Regression, Classification, and Clustering.",
  },
];

export const links = [
  { label: "GitHub", note: "Projects and code", href: "https://github.com/adityakaldhone09" },
  { label: "Email", note: "adityakaldhone9@gmail.com", href: "mailto:adityakaldhone9@gmail.com" },
  { label: "Phone", note: "+91 9689788724", href: "tel:+919689788724" },
  { label: "Resume", note: "Download PDF", href: "/resume.pdf", download: true },
];

export const location = "Pune, Maharashtra, India";
