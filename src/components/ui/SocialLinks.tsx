import type { SocialLink } from "@/content/types";
import { cn } from "@/lib/cn";

/** Row of small pill links to profiles. */
export function SocialLinks({ links, className }: { links: SocialLink[]; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-start gap-1.5 md:gap-2", className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-2.5 py-1 font-mono text-micro tracking-wider text-muted uppercase md:px-3 md:py-1.5 md:text-label md:tracking-widest transition-colors duration-300 ease-expo hover:border-accent hover:bg-accent hover:text-on-accent"
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
