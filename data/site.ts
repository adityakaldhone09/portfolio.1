// Centralised portfolio content. Update this file as your profile and links evolve.
export const profile = {
  name: "Aditya K",
  firstName: "Aditya",
  role: "Computer Science Engineering Student · Developer · Technology Enthusiast",
  focus: "Cybersecurity, AI, and product engineering",
  location: "India",
  intro:
    "I build software, explore cybersecurity, and turn ideas into useful digital products.",
  detail:
    "I'm a Computer Science Engineering student with a focus on cybersecurity. I enjoy working across the stack, experimenting with AI, and understanding how products work from the inside out.",
};

export const about = [
  "I'm pursuing a B.Tech in Computer Science Engineering with a cybersecurity specialization at G H Raisoni College of Engineering and Management (2024–2028).",
  "I like building end-to-end products, exploring security concepts, and learning by shipping projects. Pragyan AI is one of my main independent projects.",
];

export const skills: { group: string; note: string; items: string[] }[] = [
  {
    group: "Frontend & 3D",
    note: "Interfaces, interaction, and visual experiences",
    items: ["React", "Next.js", "TypeScript", "Three.js"],
  },
  {
    group: "Backend & realtime",
    note: "Application services and live communication",
    items: ["Node.js", "Redis", "Docker", "WebSockets", "WebRTC"],
  },
  {
    group: "AI & security",
    note: "Experimentation and core engineering interests",
    items: ["Python", "LLM applications", "Cybersecurity"],
  },
];

export const education = [
  {
    years: "2024–2028",
    title: "B.Tech — Computer Science Engineering (Cybersecurity)",
    where: "G H Raisoni College of Engineering and Management",
  },
];

export const experience = [
  {
    years: "Ongoing",
    title: "Independent product development — Pragyan AI",
    where: "AI-powered career-tech project",
  },
];

// Keep empty URLs empty until you add the real destinations. The UI will not
// render dead links or invented contact information.
export const links = [
  { label: "GitHub", note: "Add your GitHub profile URL", href: "" },
  { label: "LinkedIn", note: "Add your LinkedIn profile URL", href: "" },
  { label: "Email", note: "Add your preferred contact email", href: "" },
];
