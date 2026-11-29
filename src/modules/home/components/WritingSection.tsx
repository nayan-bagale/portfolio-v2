import Link from "next/link";
import { Accent, Container } from "@/components/ui";
import { PostRow } from "@/modules/blog";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/motion";
import { posts } from "@/content/posts";

/** Latest articles on the home page, with a link to the full blog. */
export function WritingSection({ limit = 3 }: { limit?: number }) {
  return (
    <section id="writing" className="section-y">
      <Container>
        <SectionHeader
          kicker="Writing"
          title={
            <>
              Notes on <Accent>frontend and JavaScript.</Accent>
            </>
          }
        />
        <div className="border-t border-line">
          {posts.slice(0, limit).map((post) => (
            <Reveal key={post.title}>
              <PostRow post={post} />
            </Reveal>
          ))}
          {/* Centered row link, same style as "Full experience" in the Experience section. */}
          <Link
            href="/blog"
            className="group flex items-center justify-center gap-2 border-b border-line py-3.5 text-small font-medium text-accent md:py-6"
          >
            <span className="border-b border-transparent transition-colors duration-300 ease-expo group-hover:border-accent">
              All posts
            </span>
            <span aria-hidden className="transition-transform duration-300 ease-expo group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
