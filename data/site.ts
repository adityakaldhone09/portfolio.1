// Source: your resume and GitHub README.
export const about = [
  "I'm a B.Tech Computer Science Engineering student specializing in cybersecurity at G H Raisoni College of Engineering and Management (2024 to 2028, CGPA 9.09), based in Pune.",
  "I’m interested in AI engineering and applied machine learning. My work spans LLM and RAG systems, assessment and learning platforms, full-stack development, and the security of the systems behind them.",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Programming languages", items: ["Python", "C++", "JavaScript", "SQL"] },
  { group: "Frontend and backend", items: ["React", "Next.js", "Node.js", "Express.js", "FastAPI", "HTML5", "CSS3"] },
  { group: "AI and machine learning", items: ["Machine Learning", "Deep Learning", "LLMs", "RAG", "NLP", "Prompt Engineering", "Reinforcement Learning", "Embeddings"] },
  { group: "Libraries", items: ["PyTorch", "TensorFlow", "NumPy", "Pandas", "OpenCV", "Matplotlib"] },
  { group: "Data and developer tools", items: ["PostgreSQL", "pgvector", "MongoDB", "Git", "GitHub", "VS Code", "Google Colab", "Ollama"] },
  { group: "Cybersecurity", items: ["Network Security", "Web Security", "Threat Intelligence"] },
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

export const contributions = [
  { title: "ShikshaSetu", role: "Backend lead", points: [
    "Led backend development in FastAPI and Python.",
    "Contributed to the RAG pipeline, performance optimization and critical bug fixing.",
    "Integrated document processing, semantic retrieval, AI-based question generation and quiz workflows.",
  ] },
  { title: "Pragyan, assessment engine", role: "Product owner and lead engineer", points: [
    "Adaptive logic that tailors each test to the person taking it.",
    "Automated query synthesis, response analysis and customized educational guidance using advanced AI models.",
  ] },
];

export const education = [
  { years: "2024–2028", title: "B.Tech, Computer Science Engineering (Cybersecurity)", where: "G H Raisoni College of Engineering and Management · CGPA 9.09" },
  { years: "2024", title: "Class XII · 81.17%", where: "Sanjay Ghodawat Junior College" },
];

export const certifications = [
  { who: "IIT Ropar with Masai School", title: "Artificial Intelligence", note: "Machine learning, deep learning, neural networks, computer vision, NLP, regression, classification and clustering." },
];

export const links = [
  { label: "GitHub", note: "Projects and code", href: "https://github.com/adityakaldhone09" },
  { label: "Email", note: "adityakaldhone9@gmail.com", href: "mailto:adityakaldhone9@gmail.com" },
  { label: "LinkedIn", note: "Professional profile", href: "https://www.linkedin.com/in/adityakaldhone-941810325" },
];
