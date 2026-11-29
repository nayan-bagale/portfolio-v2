import Link from "next/link";
import { Container } from "@/components/ui";
import { SocialLinks } from "@/components/ui";
import { site, socials } from "@/content/site";

/** Footer with social links and the large outlined wordmark. */
export function SiteFooter() {
  return (
    <footer className="pt-12 pb-8 md:pt-18">
      <Container>
        <div className="flex flex-wrap justify-between gap-6 text-note text-muted">
          <span>
            {site.footerNote[0]}
            <br />
            {site.footerNote[1]}
          </span>
          <SocialLinks links={socials} />
        </div>
        <div
          className="wordmark mt-8 font-head md:mt-12 text-[clamp(64px,18vw,240px)] leading-[0.85] font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
          aria-hidden
        >
          {site.firstName.toUpperCase()}
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-caption text-muted">
          <span>
            © {new Date().getFullYear()} {site.name}
            {site.previousVersion.url && (
              <>
                <span aria-hidden className="mx-2">
                  ·
                </span>
                <a
                  href={site.previousVersion.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 ease-expo hover:text-accent"
                >
                  {site.previousVersion.label} ↗
                </a>
              </>
            )}
          </span>
          <Link href="#top" className="transition-colors duration-300 hover:text-accent">
            Back to top ↑
          </Link>
        </div>
      </Container>
    </footer>
  );
}
