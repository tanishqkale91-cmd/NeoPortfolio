import type { PortfolioIdentity } from "@/types/portfolio";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/data/social-links";

/**
 * Centralized verified portfolio identity for KAGE / Tanishq Kale.
 */
export const PORTFOLIO: PortfolioIdentity = {
  brand: "KAGE",
  kanji: "影",
  fullName: "Tanishq Kale",
  roleTitle: "SOFTWARE DEVELOPER & CREATIVE ENGINEER",
  roleSubtitle: "[ RE-ENGINEERING DIGITAL EXPERIENCES ]",
  heroStatements: [
    "Engineering resilient systems.",
    "Crafting meaningful digital experiences.",
  ],
  availabilityLabel: "AVAILABLE FOR WORK // 2026",
  portfolioYear: "2026",
  locationLabel: "NAGPUR, INDIA",
  coordinatesLabel: "21.1458° N // 79.0882° E",
  institution: "Ramdeobaba University (RBU)",
  degree: "Computer Science & Engineering",
  email: CONTACT_EMAIL,
  socials: SOCIAL_LINKS,
  heroStackTags: ["TYPESCRIPT", "REACT", "NEXT.JS", "NODE.JS"],
  navChapters: [
    { id: "about", index: "02", label: "ABOUT", kanji: "志", href: "#about" },
    {
      id: "arsenal",
      index: "03",
      label: "ARSENAL",
      kanji: "具",
      href: "#arsenal",
    },
    {
      id: "projects",
      index: "04",
      label: "PROJECTS",
      kanji: "鍛",
      href: "#projects",
    },
    {
      id: "activity",
      index: "05",
      label: "ACTIVITY",
      kanji: "稽",
      href: "#activity",
    },
    {
      id: "experience",
      index: "06",
      label: "EXPERIENCE",
      kanji: "道",
      href: "#experience",
    },
    {
      id: "contact",
      index: "07",
      label: "CONTACT",
      kanji: "文",
      href: "#contact",
    },
  ],
  about: {
    chapterIndex: "02",
    kanji: "志",
    headline: ["DISCIPLINE IN CODE.", "CREATIVITY IN DESIGN."],
    leadQuote:
      "Every resilient interface begins as clean structure, refined by visual restraint and curiosity for how things work beneath the surface.",
    paragraphs: [
      "I am Tanishq Kale — a Computer Science and Engineering student at Ramdeobaba University (RBU), software developer, and creative engineer building under the studio mark KAGE (影).",
      "My path started with programming fundamentals and problem solving, grew through JavaScript, React, and full-stack architecture, and sharpened through hands-on visual design work during my graphic design internship at Mechhelp and campus involvement with the GFG Campus Body at RBU.",
      "I care equally about how a system behaves under load and how a screen guides the eye — blending structured engineering with expressive editorial composition and purposeful motion.",
    ],
    principles: [
      {
        code: "01",
        kanji: "構",
        title: "Structure Before Ornament",
        description:
          "Clear data boundaries, semantic markup, and predictable state architecture precede every visual flourish.",
      },
      {
        code: "02",
        kanji: "匠",
        title: "Craft In Interaction",
        description:
          "Motion should orient the reader and respond to intent — never obscure content or exhaust the browser.",
      },
      {
        code: "03",
        kanji: "学",
        title: "Continuous Practice",
        description:
          "Moving deliberately from core CS fundamentals into full-stack systems, hackathons, and creative frontend work.",
      },
    ],
    education: [
      {
        stage: "TECHNICAL TEAM // SEP – PRESENT",
        kanji: "技",
        title: "Technical Team Member",
        institution: "GFG Campus Body, Ramdeobaba University (RBU)",
        detail: "Technical Team / Campus Involvement",
      },
      {
        stage: "ACADEMICS",
        kanji: "学",
        title: "B.Tech — Computer Science & Engineering",
        institution: "Ramdeobaba University (RBU), Nagpur",
        detail: "Core CS fundamentals, software architecture, algorithms, and full-stack development.",
      },
      {
        stage: "DESIGN TENURE",
        kanji: "匠",
        title: "Graphic Design Intern",
        institution: "Mechhelp",
        detail: "Visual hierarchy, layout composition, brand consistency, and editorial craft.",
      },
    ],
    dossier: [
      { label: "PRACTITIONER", value: "Tanishq Kale" },
      { label: "MONIKER", value: "KAGE (影)" },
      { label: "CAMPUS ROLE", value: "Technical Team Member — GFG Campus Body, RBU" },
      { label: "ACADEMICS", value: "B.Tech CSE — Ramdeobaba University (RBU)" },
      { label: "DESIGN TENURE", value: "Graphic Design Intern — Mechhelp" },
      { label: "GITHUB", value: "@tanishqkale91-cmd" },
    ],
  },
  contact: {
    chapterIndex: "07",
    kanji: "文",
    headline: ["LET'S WRITE", "THE NEXT CHAPTER."],
    subtitle: "Have a project, opportunity or interesting idea? Let's connect.",
    availabilityNote: "Open to software engineering & creative frontend work.",
  },
  afterword: {
    tagline: ["BUILT WITH DISCIPLINE.", "DESIGNED WITH INTENTION."],
    copyrightName: "Tanishq Kale",
  },
};
