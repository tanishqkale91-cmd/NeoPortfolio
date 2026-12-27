import type { SkillCategory } from "@/types/portfolio";

/**
 * Technical Arsenal — structured into four editorial disciplines without
 * invented proficiency percentages. Every technology from the existing
 * portfolio is preserved with honest `confirmed` markers.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    index: "01",
    kanji: "言",
    title: "Programming Languages",
    disciplineLabel: "FOUNDATIONS // ALGORITHMS // WEB",
    summary:
      "Core languages supporting computer science coursework, problem solving, and full-stack web engineering.",
    tools: [
      { name: "JavaScript", note: "ESNext & full-stack web", confirmed: true },
      { name: "TypeScript", note: "Strict typed systems", confirmed: true },
      { name: "C / C++", note: "Systems & problem solving", confirmed: true },
      { name: "Java", note: "Verified via GitHub (threadhub)", confirmed: true },
      { name: "Python", note: "Verified via GitHub (KrishiMitra)", confirmed: true },
    ],
  },
  {
    id: "tools",
    index: "02",
    kanji: "工",
    title: "Development & Design Tools",
    disciplineLabel: "WORKFLOW // VERSIONING // CRAFT",
    summary:
      "Engineering workflow utilities paired with graphic design tooling strengthened during the Mechhelp internship.",
    tools: [
      { name: "Git & GitHub", note: "Branching & collaboration", confirmed: true },
      { name: "VS Code", note: "Primary workspace", confirmed: true },
      { name: "Graphic Design Suite", note: "Visual layout & assets", confirmed: true },
      { name: "Figma", note: "UI layout & wireframing", confirmed: true },
    ],
  },
  {
    id: "frameworks",
    index: "03",
    kanji: "表",
    title: "Frameworks & Libraries",
    disciplineLabel: "INTERFACE // MOTION // SYSTEMS",
    summary:
      "Responsive editorial interfaces, component architecture, state choreography, and semantic layout systems.",
    tools: [
      { name: "React", note: "Component systems & hooks", confirmed: true },
      { name: "Next.js", note: "App Router & SSR", confirmed: true },
      { name: "Tailwind CSS", note: "Token-driven layouts", confirmed: true },
      { name: "HTML5 & CSS3", note: "Semantic layout & clips", confirmed: true },
      { name: "GSAP & ScrollTrigger", note: "Timeline choreography", confirmed: true },
      { name: "Framer Motion", note: "Interactive UI states", confirmed: true },
    ],
  },
  {
    id: "backend-databases",
    index: "04",
    kanji: "蔵",
    title: "Backend & Databases",
    disciplineLabel: "APIS // STORAGE // MODELING",
    summary:
      "Structured server routes, REST API design, data modeling, and persistence layers powering full-stack applications.",
    tools: [
      { name: "Node.js", note: "Runtime & APIs", confirmed: true },
      { name: "Express.js", note: "Server routing & middleware", confirmed: true },
      { name: "REST APIs", note: "Resource & validation design", confirmed: true },
      { name: "Next.js Route Handlers", note: "Full-stack endpoints", confirmed: true },
      { name: "PostgreSQL", note: "Relational database", confirmed: true },
      { name: "MongoDB", note: "Document database", confirmed: true },
      { name: "SQL Fundamentals", note: "Relational modeling", confirmed: true },
    ],
  },
];
