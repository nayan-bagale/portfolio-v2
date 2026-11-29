import type { Role } from "./types";

/**
 * Work history, newest first. Roles with the same company are grouped under one header.
 * In `summary` and `highlights`, wrap a keyword in **double stars** to show it in the strong text colour.
 */
export const experience: Role[] = [
  {
    period: "Sep 2025 – Now",
    type: "Full time",
    title: "Software Engineer",
    company: "CentraLogic",
    location: "Pune",
    logo: "/centralogic_logo.jpeg",
    highlights: [
      "Built a cross-platform **Font Management app** for **web and Electron** with **React, TypeScript, GraphQL, and Redux**, localized into **6 languages**.",
      "Improved app responsiveness by moving heavy background work into **Web Workers and Service Workers**.",
      "Designed **offline-first storage** with **IndexedDB**, and **real-time desktop state** that combines API data with live event streams.",
      "Improved **accessibility** with keyboard navigation, focus management, and screen-reader-friendly interactions.",
      "Owned key modules end to end as **Module Owner**, from technical design and release planning to production fixes. Kept every release within **SonarQube quality gates**.",
      "**Mentored junior developers** through code reviews and design discussions, and worked with product, design, and backend teams to turn requirements into solutions.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Electron",
      "GraphQL",
      "Redux",
      "IndexedDB",
      "Web Workers",
      "i18n",
      "SonarQube",
      "Jenkins",
      "GitHub Actions",
    ],
  },
  {
    period: "Aug 2024 – Sep 2025",
    type: "Full time",
    title: "Full Stack Engineer",
    company: "CloudOptimo",
    legalName: "Xpanso Technologies",
    location: "Pune",
    logo: "/cloudoptimo_logo.jpeg",
    highlights: [
      "Built the product's web app on IBM's **Carbon Design System**.",
      "Engineered a **Document Management System** with **real-time status tracking**, team assignments, and secure file handling.",
      "Built **Java (Spring Boot) APIs** for an **inventory management system**, working with the backend team on the **MySQL** data layer.",
      "Integrated **Keycloak authentication** with **role-based access control (RBAC)**.",
      "Migrated an app to **Next.js**, improving SEO and load performance.",
      "Built a **cost calculator for AWS EC2 and Azure VMs** so teams can analyze and optimize cloud spend.",
    ],
    stack: ["Next.js", "Carbon Design System", "Keycloak", "Java", "Spring Boot", "MySQL"],
  },
  {
    period: "Aug 2023 – Feb 2024",
    type: "Internship",
    title: "Full Stack Engineer Intern",
    company: "Edifition",
    location: "Remote",
    logo: "/edifition_logo.jpeg",
    highlights: [
      "Built the company website with **Next.js, React, Tailwind CSS, and Framer Motion** in a small team.",
      "Added a **CMS** to streamline content updates.",
      "Set up a **PostgreSQL** database with **Drizzle ORM**.",
      "Made the website **3x faster** by optimizing its **images and fonts**.",
    ],
    stack: ["Next.js", "React", "PostgreSQL", "Drizzle ORM"],
  },
];

/** Copy and labels of the experience section on the home page. */
export const experienceCopy = {
  /** Under the section heading, on every screen. */
  aside: "Web, desktop, and backend work, from design review to production.",
  /** Desktop only, under the heading in the left column. One line of proof from the latest role. */
  highlight:
    "Most recently: a cross-platform font management app for web and Electron, shipped in 6 languages.",
  present: "Present",
  fullLabel: "Full experience",
  fullHref: "/experience",
};

/** The /experience page. */
export const experiencePage = {
  metaTitle: "Experience",
  metaDescription: "Nayan Bagale's work experience: roles, companies, what was built and the stack used.",
  kicker: "Experience",
  title: { before: "Where I've ", accent: "shipped." },
  tagline: "Web, desktop and backend work, from design review to production.",
  counters: {
    organizations: "Organizations",
    roles: "Roles",
    years: "Years full time",
  },
  stackLabel: "Skills",
};
