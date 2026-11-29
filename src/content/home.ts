/** Copy for the home page sections that are not lists of records. */

export type HeadlineSegment = { text: string; accent?: boolean };

export type CodeEntry = {
  key: string;
  value: string | boolean | string[];
  /** Print an array one item per line. */
  multiline?: boolean;
};

export const hero = {
  /** Part of the page's h1, so it carries the name and role for search engines. */
  eyebrow: "Nayan Bagale · Full Stack Engineer",
  /** One inner array per line of the headline. */
  headline: [
    [{ text: "I build products" }],
    [{ text: "end to end," }],
    [{ text: "from " }, { text: "UI", accent: true }, { text: " to " }, { text: "APIs", accent: true }],
    [{ text: "and systems." }],
  ] as HeadlineSegment[][],
  intro:
    "I'm a full stack engineer with 2+ years of experience building web and desktop apps, from React interfaces to APIs, auth and offline-first data.",
  primaryCta: "Book a call",
  secondaryCta: { label: "See my work", href: "/#projects" },
  codeCard: {
    filename: "nayan.ts",
    name: "nayan",
    entries: [
      { key: "role", value: "Software Engineer" },
      { key: "company", value: "CentraLogic" },
      { key: "frontend", value: ["React", "Next.js", "TypeScript"] },
      { key: "backend", value: ["Node.js", "Express.js", "GraphQL"] },
      { key: "data", value: ["PostgreSQL", "MySQL", "MongoDB"] },
      { key: "focus", value: ["system design", "APIs and auth", "performance"], multiline: true },
      { key: "openToWork", value: true },
    ] as CodeEntry[],
  },
  chips: {
    current: { label: "Currently at", value: "CentraLogic" },
    openSource: { label: "Open source", value: "Cal.com contributor" },
  },
};

export const marquee = {
  tech: ["React", "Node.js", "TypeScript", "Java", "Next.js", "GraphQL", "PostgreSQL", "AWS", "System design"],
  companies: ["CentraLogic", "CloudOptimo", "Edifition", "Cal.com"],
};

export const tagline = {
  kicker: "What I care about",
  text: "Web, desktop and backend work, from design review to production.",
};

export const contact = {
  kicker: "Ready when you are",
  title: { before: "Let's ", accent: "talk." },
  text: "Hiring for a full stack or frontend role, or have a project in mind? Book a 15-minute call or email me.",
  primaryCta: "Book a call",
  /** Text before the email address under the buttons. Shown only when `site.email` is set. */
  emailLead: "Or write to me at",
  /** Pre-filled subject and body of the email the link opens. Plain text; line breaks are kept. */
  emailTemplate: {
    subject: "Hello Nayan, let's work together",
    body: [
      "Hi Nayan,",
      "",
      "I'd like to talk about:",
      "[ ] A full-time role",
      "[ ] A freelance project",
      "[ ] A collaboration",
      "[ ] Something else",
      "",
      "A few details:",
      "",
      "",
      "Name / company:",
      "",
      "Thanks,",
    ].join("\n"),
  },
  /** Opens the CV on Google Drive in a new tab, so it says "View", not "Download". */
  cvCta: "View CV",
  photo: { src: "/nayan.jpg", alt: "Portrait of Nayan Bagale" },
};
