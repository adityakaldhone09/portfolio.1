// ============================================================
// PORTFOLIO CONFIGURATION
// Edit this file to update your personal information, skills,
// projects, and social links without touching any component.
// ============================================================

export const personalInfo = {
  name: "Aditya K",
  firstName: "Aditya",
  greeting: "HEY, I'M ADITYA",
  headline: "Building Digital Experiences Beyond Boundaries.",
  subtitle: "Computer Science Engineering Student · Developer · Technology Enthusiast",
  bio: "I'm a passionate Computer Science student who loves crafting elegant digital experiences at the intersection of design and technology. From building scalable web applications to exploring cybersecurity, I turn complex problems into clean, impactful solutions.",
  location: "India",
  availableForWork: true,
  email: "aditya@example.com",
  github: "https://github.com/adityak",
  linkedin: "https://linkedin.com/in/adityak",
  twitter: "",
  resume: "/resume.pdf",
};

export const aboutMe = {
  intro: `I'm a Computer Science Engineering student driven by curiosity and a deep passion for technology. My journey spans from frontend development to cybersecurity, always seeking to understand systems at their core.`,
  philosophy: `I believe that great software is built at the intersection of technical excellence and human empathy. Every line of code is an opportunity to create something meaningful.`,
  education: [
    {
      degree: "B.E. in Computer Science Engineering",
      institution: "Your University",
      year: "2022 – 2026",
      focus: "Software Engineering, Cybersecurity, Distributed Systems",
    },
  ],
  interests: [
    "Full-Stack Web Development",
    "Cybersecurity & Ethical Hacking",
    "Open Source Contribution",
    "System Design & Architecture",
    "3D Web Graphics & Creative Coding",
  ],
};

export const skills = {
  "Programming Languages": [
    "Python", "TypeScript", "JavaScript", "C", "C++", "Java", "Bash",
  ],
  "Frontend Development": [
    "React", "Next.js", "Three.js", "React Three Fiber", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3",
  ],
  "Backend Development": [
    "Node.js", "Express.js", "FastAPI", "REST APIs", "GraphQL", "WebSockets",
  ],
  "Databases": [
    "PostgreSQL", "MongoDB", "Redis", "MySQL", "Prisma",
  ],
  "Cybersecurity": [
    "Penetration Testing", "OWASP", "Burp Suite", "Wireshark", "Linux Security", "CTF",
  ],
  "Developer Tools": [
    "Git", "Docker", "Linux", "VS Code", "Postman", "GitHub Actions",
  ],
  "Other Technologies": [
    "WebGL", "GLSL Shaders", "GSAP", "WebRTC", "OAuth 2.0", "JWT",
  ],
};

export const projects = [
  {
    id: 1,
    title: "CyberSec Dashboard",
    description: "A real-time cybersecurity monitoring dashboard built with Next.js and WebSockets, featuring threat detection visualization and live log analysis.",
    tags: ["Next.js", "TypeScript", "WebSockets", "D3.js", "PostgreSQL"],
    category: "Security",
    image: "/images/project-1.jpg",
    github: "https://github.com/adityak/cybersec-dashboard",
    live: "",
    featured: true,
  },
  {
    id: 2,
    title: "Neural Text Studio",
    description: "An AI-powered text generation and editing platform leveraging open-source LLMs, with a sleek collaborative editing interface.",
    tags: ["React", "FastAPI", "Python", "LLM", "Redis"],
    category: "AI/ML",
    image: "/images/project-2.jpg",
    github: "https://github.com/adityak/neural-text-studio",
    live: "https://neural-text-studio.vercel.app",
    featured: true,
  },
  {
    id: 3,
    title: "DevCollab",
    description: "A collaborative code review platform with real-time pair programming, inline comments, and GitHub integration.",
    tags: ["Next.js", "WebRTC", "Node.js", "MongoDB", "Socket.io"],
    category: "Developer Tools",
    image: "/images/project-3.jpg",
    github: "https://github.com/adityak/devcollab",
    live: "https://devcollab.vercel.app",
    featured: true,
  },
  {
    id: 4,
    title: "Orbital API Gateway",
    description: "A lightweight, high-performance API gateway with rate limiting, JWT authentication, and distributed request tracing.",
    tags: ["Node.js", "Redis", "Docker", "JWT", "Prometheus"],
    category: "Backend",
    image: "/images/project-4.jpg",
    github: "https://github.com/adityak/orbital-gateway",
    live: "",
    featured: false,
  },
];

export const experience = [
  {
    type: "work" as const,
    title: "Software Development Intern",
    organization: "Tech Company",
    period: "May 2024 – Aug 2024",
    description: "Developed and maintained full-stack web features, improved API response times by 40%, and collaborated in agile sprints.",
    tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    type: "achievement" as const,
    title: "1st Place — National Hackathon",
    organization: "HackIndia 2024",
    period: "2024",
    description: "Led a 4-person team to build a real-time disaster response coordination system in 24 hours.",
    tags: ["Next.js", "WebSockets", "Maps API"],
  },
  {
    type: "certification" as const,
    title: "Certified Ethical Hacker (CEH)",
    organization: "EC-Council",
    period: "2023",
    description: "Completed ethical hacking certification covering network security, penetration testing, and vulnerability assessment.",
    tags: ["Cybersecurity", "Penetration Testing"],
  },
  {
    type: "achievement" as const,
    title: "Open Source Contributor",
    organization: "GitHub",
    period: "2023 – Present",
    description: "Active contributor to open-source projects with 500+ contributions, maintaining two personal OSS libraries.",
    tags: ["Open Source", "TypeScript"],
  },
];

export const hyperspace = {
  durationMs: 5500,       // total animation duration
  skipable: true,
  replayable: true,
  particleCount: {
    high: 8000,            // high-end devices
    medium: 4000,          // mid-range devices
    low: 1500,             // low-end / mobile
  },
};
