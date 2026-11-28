import type { Metadata } from "next";
import { BlogIndexPage } from "@/modules/blog";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description: "Articles by Nayan Bagale on frontend, backend and building products.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogIndexPage posts={posts} />;
}
