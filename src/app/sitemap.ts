import type { MetadataRoute } from "next";
import { getLocalPosts } from "@/content/posts";
import { site } from "@/content/site";

/** Public pages. /book is left out on purpose: the booking buttons open Cal.com instead. */
const pages = ["", "/experience", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const postPages = getLocalPosts().map((post) => `/blog/${post.slug}`);
  return [...pages, ...postPages].map((path) => ({ url: `${site.url}${path}`, lastModified }));
}
