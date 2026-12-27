import type { SocialLink } from "@/types/portfolio";

export const CONTACT_EMAIL = "tanishqkale91@gmail.com";
export const GITHUB_USERNAME = "tanishqkale91-cmd";
export const GITHUB_PROFILE_URL = "https://github.com/tanishqkale91-cmd";
export const LINKEDIN_PROFILE_URL =
  "https://www.linkedin.com/in/tanishq-kale-9a262a373/";

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "@tanishqkale91-cmd",
    url: GITHUB_PROFILE_URL,
    verified: true,
    platform: "github",
  },
  {
    label: "LinkedIn",
    handle: "in/tanishq-kale-9a262a373",
    url: LINKEDIN_PROFILE_URL,
    verified: true,
    platform: "linkedin",
  },
  {
    label: "Email",
    handle: CONTACT_EMAIL,
    url: `mailto:${CONTACT_EMAIL}`,
    verified: true,
    platform: "email",
  },
];
