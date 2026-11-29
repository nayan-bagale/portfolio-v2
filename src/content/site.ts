import type { Metadata } from "next";
import type { NavItem, SocialLink } from "./types";

export const site = {
  name: "Nayan Bagale",
  firstName: "Nayan",
  lastName: "Bagale",
  role: "Full Stack Engineer",
  location: "Pune, India",
  /** Used by the Person schema (JSON-LD). */
  city: "Pune",
  countryCode: "IN",
  /** Portrait used by the Person schema. */
  portrait: "/nayan.jpg",
  url: "https://www.nayanbagale.me",
  title: "Nayan Bagale | Full Stack Engineer",
  description:
    "Full stack engineer building web apps, desktop apps and APIs end to end, from clean interfaces to reliable backend systems. Open to new roles.",
  /** Adds an "Or write to me at" mailto line under the contact section buttons. Leave empty to hide it. */
  email: "nvbagale@gmail.com",
  cvUrl: "https://drive.google.com/file/d/1aj4Ysiz2T1XRpcF-JOltV1Lfn5sS76Ww/view?usp=sharing",
  footerNote: ["Full stack engineer in India.", "Building products from interface to API."],
  /** The old portfolio, linked from the footer. Leave empty to hide the link. */
  previousVersion: { label: "Previous version", url: "https://v1.nayanbagale.me" },
} as const;

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/nayan-bagale" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nayan-bagale" },
  { label: "X", href: "https://x.com/nayan_bagale" },
  { label: "LeetCode", href: "https://leetcode.com/u/nayan-bagale/" },
  { label: "CV", href: site.cvUrl },
];

/**
 * Metadata for one page: its own canonical URL and social preview text.
 * Child `openGraph` and `twitter` objects replace the root ones, so the shared fields are repeated here.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    // The root image files (src/app/opengraph-image.tsx, twitter-image.tsx) are not inherited once a page sets these objects.
    openGraph: { type: "website", siteName: site.name, url: path, title: fullTitle, description, images: "/opengraph-image" },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: "/twitter-image" },
  };
}

export const nav: NavItem[] = [
  { label: "Experience", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Open Source", href: "/#open-source" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

/** The /book page, where the hero "Book a call" button leads. Cal.com link: cal.com/<username>/<eventSlug>. */
export const booking = {
  /** The on-site booking page. Kept working, but the buttons use `callUrl` for now. */
  href: "/book",
  /** Public Cal.com page the "Book a call" buttons open in a new tab. */
  callUrl: "https://cal.com/nayan-bagale-1cuj1h/15min",
  username: "nayan-bagale-1cuj1h",
  eventSlug: "testing",
  /** Without it the booker calls this site's own /atoms/... routes and gets 404. */
  apiUrl: "https://api.cal.com/v2",
  metaTitle: "Book a call",
  metaDescription: "Pick a time to talk with Nayan Bagale about a role, a project or a collaboration.",
  kicker: "Book a call",
  title: { before: "Pick a time that ", accent: "works for you." },
  intro: "Choose a slot below and the invite lands in your calendar.",
};

/**
 * Where the hero and contact section "Book a call" buttons point. External, so `Button` opens it in a
 * new tab. Switch back to `booking.href` to use the on-site /book page again.
 */
export const contactHref = booking.callUrl;
