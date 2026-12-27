export type ChapterId =
  | "about"
  | "arsenal"
  | "projects"
  | "activity"
  | "experience"
  | "contact";

export interface NavChapter {
  id: ChapterId;
  index: string;
  label: string;
  kanji: string;
  href: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string | null;
  verified: boolean;
  platform: "github" | "linkedin" | "email" | "portfolio";
}

export interface PortfolioIdentity {
  brand: string;
  kanji: string;
  fullName: string;
  roleTitle: string;
  roleSubtitle: string;
  heroStatements: [string, string];
  availabilityLabel: string;
  portfolioYear: string;
  locationLabel: string;
  coordinatesLabel: string;
  institution: string;
  degree: string;
  email: string | null;
  socials: SocialLink[];
  heroStackTags: string[];
  navChapters: NavChapter[];
  about: {
    chapterIndex: string;
    kanji: string;
    headline: [string, string];
    leadQuote: string;
    paragraphs: string[];
    principles: Array<{
      code: string;
      kanji: string;
      title: string;
      description: string;
    }>;
    education: Array<{
      stage: string;
      kanji: string;
      title: string;
      institution: string;
      detail: string;
      editable?: boolean;
    }>;
    dossier: Array<{
      label: string;
      value: string;
      editable?: boolean;
    }>;
  };
  contact: {
    chapterIndex: string;
    kanji: string;
    headline: [string, string];
    subtitle: string;
    availabilityNote: string;
  };
  afterword: {
    tagline: [string, string];
    copyrightName: string;
  };
}

export interface SkillCategory {
  id: string;
  index: string;
  kanji: string;
  title: string;
  disciplineLabel: string;
  summary: string;
  tools: Array<{
    name: string;
    note: string;
    confirmed: boolean;
  }>;
}

export type ProjectLayoutVariant =
  | "feature-wide"
  | "split-left"
  | "split-right"
  | "editorial-horizontal";

export interface ProjectItem {
  id: string;
  number: string;
  kanji: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  contribution: string;
  stack: string[];
  highlights: string[];
  image: string;
  imageAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
  repoName?: string | null;
  primaryLanguage?: string | null;
  updatedAt?: string | null;
  stars?: number;
  forks?: number;
  layout: ProjectLayoutVariant;
  plateCode: string;
}

export interface JourneyMilestone {
  id: string;
  index: string;
  chapterCode: string;
  kanji: string;
  verticalMotto: string;
  entryType: "education" | "technical" | "professional" | "organization";
  yearLabel: string;
  phase: string;
  category?: string;
  title: string;
  organization: string;
  location: string;
  summary: string;
  skills: string[];
  details: string[];
  verified: boolean;
  highlighted?: boolean;
  side: "left" | "right";
}
