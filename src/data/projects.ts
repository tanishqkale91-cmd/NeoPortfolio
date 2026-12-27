import type { ProjectItem } from "@/types/portfolio";

/**
 * The Forge — Curated Engineering Works.
 * Repository URLs, live Vercel deployments, primary languages, and update
 * dates verified from https://api.github.com/users/tanishqkale91-cmd/repos.
 * BHASHINI Negotiation Engine is not publicly listed on the profile, so its
 * repository and live links remain honestly null.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "threadhub",
    number: "01",
    kanji: "糸",
    name: "Threadhub",
    subtitle: "Threaded Community & Discussion Platform",
    category: "FULL-STACK WEB APPLICATION",
    year: "2026",
    summary:
      "A collaborative threaded discussion platform designed to keep conversations structured, legible, and easy to navigate across growing communities.",
    description:
      "Threadhub explores organized dialogue on the web — balancing clean information hierarchy, responsive interaction patterns, and full-stack application flow. Verified public repository and live deployment are linked below.",
    contribution:
      "Public repository published at tanishqkale91-cmd/threadhub (primary language: Java) with a live deployment hosted on Vercel.",
    stack: ["Java", "Full-Stack", "UI Architecture", "Vercel"],
    highlights: [
      "Structured threaded conversation flow",
      "Clean editorial content hierarchy",
      "Verified live deployment on Vercel",
    ],
    image: "/images/projects/threadhub.webp",
    imageAlt:
      "Japanese manga ink illustration of timber bridges linked by glowing crimson silk threads across a misty valley",
    githubUrl: "https://github.com/tanishqkale91-cmd/threadhub",
    liveUrl: "https://threadhub-silk.vercel.app",
    repoName: "threadhub",
    primaryLanguage: "Java",
    updatedAt: "2026-10-10",
    stars: 0,
    forks: 0,
    layout: "feature-wide",
    plateCode: "PLATE // PRJ-01",
  },
  {
    id: "geekstober",
    number: "02",
    kanji: "祭",
    name: "Geekstober",
    subtitle: "Open-Source & Autumn Developer Event Showcase",
    category: "FRONTEND & EVENT EXPERIENCE",
    year: "2026",
    summary:
      "An expressive web experience built around Geekstober — combining bold event storytelling, contributor clarity, and engaging visual energy.",
    description:
      "Geekstober brings developers together around seasonal building and open-source momentum. Designed to communicate schedules, participation pathways, and community spirit cleanly without clutter.",
    contribution:
      "Published publicly at tanishqkale91-cmd/GFG-HactoberFest (primary language: JavaScript) alongside Hacktoberfest/Geektoberfest repository forks.",
    stack: ["JavaScript", "Frontend", "Open Source"],
    highlights: [
      "Event-first storytelling layout",
      "Clear contributor onboarding structure",
      "Distinctive visual art direction",
    ],
    image: "/images/projects/geekstober.webp",
    imageAlt:
      "Japanese manga ink illustration of an autumn torii courtyard festival with floating crimson lanterns and parchment scrolls",
    githubUrl: "https://github.com/tanishqkale91-cmd/GFG-HactoberFest",
    liveUrl: null,
    repoName: "GFG-HactoberFest",
    primaryLanguage: "JavaScript",
    updatedAt: "2026-10-01",
    stars: 0,
    forks: 0,
    layout: "split-left",
    plateCode: "PLATE // PRJ-02",
  },
  {
    id: "bhashini-negotiation-engine",
    number: "03",
    kanji: "和",
    name: "BHASHINI Negotiation Engine",
    subtitle: "Multilingual Negotiation & Dialogue Workflow",
    category: "SYSTEMS & LANGUAGE ENGINEERING",
    year: "2026",
    summary:
      "A negotiation engine built around BHASHINI to bridge language barriers in real-time exchange and structured decision workflows.",
    description:
      "Explores bridging multilingual communication with clear negotiation states, translating intent accurately so participants can converge on fair outcomes across languages.",
    contribution:
      "Repository is not currently public under tanishqkale91-cmd; curated from verified portfolio records.",
    stack: ["BHASHINI", "API Integration", "Multilingual Workflows"],
    highlights: [
      "Cross-language exchange framing",
      "Structured multi-step negotiation state",
      "Designed for clarity under live interaction",
    ],
    image: "/images/projects/bhashini.webp",
    imageAlt:
      "Japanese manga ink illustration of two envoys exchanging crimson-sealed parchment scrolls on a stone bridge beneath red maple leaves",
    githubUrl: null,
    liveUrl: null,
    repoName: null,
    primaryLanguage: null,
    updatedAt: null,
    layout: "split-right",
    plateCode: "PLATE // PRJ-03",
  },
  {
    id: "emergency-route-management",
    number: "04",
    kanji: "路",
    name: "Emergency Route Management System",
    subtitle: "Rapid Pathfinding & Incident Routing System",
    category: "ALGORITHMS & CIVIC SYSTEMS",
    year: "2026",
    summary:
      "A routing system focused on guiding emergency responders along clear, high-priority corridors when roadblocks or disruptions appear.",
    description:
      "Models emergency dispatch priorities as clear visual pathways — helping surface unobstructed routes and communicate status swiftly during time-sensitive situations.",
    contribution:
      "Published at tanishqkale91-cmd/Emergency-Route-Predection (primary language: JavaScript) with a live hackathon deployment on Vercel.",
    stack: ["JavaScript", "Routing Logic", "Web UI", "Vercel"],
    highlights: [
      "Clear unobstructed corridor visualization",
      "Priority-focused status communication",
      "Live deployment built for GFG internal hackathon",
    ],
    image: "/images/projects/emergency-route.webp",
    imageAlt:
      "Aerial woodblock manga ink map showing a bright vermilion crimson route curving through mountain roads past inked barriers",
    githubUrl: "https://github.com/tanishqkale91-cmd/Emergency-Route-Predection",
    liveUrl: "https://gfg-internal-hackathon.vercel.app",
    repoName: "Emergency-Route-Predection",
    primaryLanguage: "JavaScript",
    updatedAt: "2026-12-17",
    stars: 0,
    forks: 0,
    layout: "editorial-horizontal",
    plateCode: "PLATE // PRJ-04",
  },
  {
    id: "faculty-upgradation-platform",
    number: "05",
    kanji: "棟",
    name: "Faculty Upgradation Platform",
    subtitle: "Academic Growth & Credential Workflow System",
    category: "INSTITUTIONAL FULL-STACK PLATFORM",
    year: "2026",
    summary:
      "A dedicated academic platform streamlining faculty development tracking, milestone submissions, and institutional progression workflows.",
    description:
      "Replaces scattered documents and manual tracking with structured progression paths, enabling educators and administrators to monitor development clearly.",
    contribution:
      "Published at tanishqkale91-cmd/faculty-upgradation-platform (primary language: JavaScript) with a live deployment on Vercel.",
    stack: ["JavaScript", "Full-Stack", "Workflows", "Vercel"],
    highlights: [
      "Structured milestone and record organization",
      "Role-aware review and progression clarity",
      "Verified live deployment on Vercel",
    ],
    image: "/images/projects/faculty-platform.webp",
    imageAlt:
      "Japanese manga ink illustration of a stone staircase ascending through red autumn maples toward a timber library dojo pavilion",
    githubUrl: "https://github.com/tanishqkale91-cmd/faculty-upgradation-platform",
    liveUrl: "https://faculty-upgradation-platform.vercel.app",
    repoName: "faculty-upgradation-platform",
    primaryLanguage: "JavaScript",
    updatedAt: "2026-10-10",
    stars: 0,
    forks: 0,
    layout: "editorial-horizontal",
    plateCode: "PLATE // PRJ-05",
  },
];
