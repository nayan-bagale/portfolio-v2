import type { IconName } from "@/lib/icons";

export type NavItem = {
  label: string;
  /** Path with a hash, such as "/#work". */
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Role = {
  /** "Mon YYYY – Mon YYYY", or "Mon YYYY – Now" for the current role. Durations are computed from it. */
  period: string;
  type: string;
  title: string;
  /** Roles with the same company name are grouped under one company header. */
  company: string;
  /** Registered company name when `company` is a product or brand, shown in the meta line. Optional. */
  legalName?: string;
  /** City shown next to the company. Optional. */
  location?: string;
  /** Company logo path in /public, such as "/logos/centralogic.png". Without it the initials are shown. */
  logo?: string;
  summary?: string;
  highlights?: string[];
  stack: string[];
};

export type SkillGroup = {
  title: string;
  description: string;
  icon: IconName;
  items: string[];
  /** Fills the card with the accent colour. */
  featured?: boolean;
};

/**
 * A short, silent, looping clip. `webm` is the main file; `mp4` (H.264) is an optional fallback for older
 * iPhones. `poster` is shown until the clip plays, and instead of it for reduced motion. Same size as the video.
 */
export type PreviewVideoSource = { webm: string; mp4?: string; poster: string };

export type Project = {
  name: string;
  category: string;
  /** One line under the name. */
  description: string;
  /** Optional bullet list under the description. */
  highlights?: string[];
  stack: string[];
  live?: string;
  code?: string;
  /** Uses the dark, inverted card. */
  featured?: boolean;
  /**
   * Video, GIF or image shown in a browser frame; the card then spans two columns.
   * `video` wins over `src`. Paths are in /public, such as "/skydock.webm". With neither, a placeholder is shown.
   */
  preview?: { video?: PreviewVideoSource; src?: string; alt: string; placeholder: string };
  /** Keeps the project in content but leaves it off the site. */
  hidden?: boolean;
};

/** The "Currently building" strip under the projects grid. */
export type CurrentlyBuilding = {
  label: string;
  /** One line on what is being built right now. */
  text: string;
  /** Optional link, such as a GitHub repo or profile. Leave empty to hide it. */
  link: string;
  linkLabel: string;
  /** Shown as "<updatedLabel> <updatedAt>", such as "Updated Nov 2026". */
  updatedLabel: string;
  updatedAt: string;
};

export type PullRequest = {
  /** PR number without the hash, such as 12345. */
  number: number;
  title: string;
  href: string;
};

/** One open source project and the PRs contributed to it. */
export type OpenSourceProject = {
  name: string;
  /** Repository page, such as "https://github.com/calcom/cal.com". */
  repo: string;
  pullRequests: PullRequest[];
};

/** One block of a post written in this project. */
export type PostBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; code: string }
  | { type: "quote"; text: string };

export type Post = {
  title: string;
  topic: string;
  /** Display date, such as "Aug 2026". */
  date?: string;
  summary: string;
  /** External article (Medium and so on). Opens in a new tab. */
  href?: string;
  /** Local article: served at /blog/<slug> and rendered from `body`. */
  slug?: string;
  body?: PostBlock[];
};
