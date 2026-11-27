import Link from "next/link";
import { Accent, Container } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { experience, experienceCopy } from "@/content/experience";
import { tagline } from "@/content/home";
import { CompanyBlock, groupByCompany } from "./CompanyBlock";
import { SectionHeader } from "./SectionHeader";

/** Home page experience: companies and positions only, with a link to the full /experience page. */
export function ExperienceSection() {
  const groups = groupByCompany(experience);

  return (
    <section id="work" className="section-y">
      <Container>
        {/* Desktop: the heading sticks on the left while the list scrolls on the right. */}
        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader
              kicker="Experience"
              title={
                <>
                  Two years of owning features <Accent>end to end.</Accent>
                </>
              }
              aside="Web, desktop, and backend work, from design review to production."
            />
            {/* Desktop only: fills the left column under the heading. */}
            <p className="hidden border-t border-line pt-8 font-head text-card-title text-muted lg:block">
              {tagline.text}
            </p>
          </div>
          <div className="max-w-[760px] border-b border-line lg:max-w-none">
            {groups.map((group) => (
              <Reveal key={group.company}>
                <CompanyBlock group={group} presentLabel={experienceCopy.present} />
              </Reveal>
            ))}
            {/* Centered row link; the Writing section's "All posts" uses the same style. */}
            <Link
              href={experienceCopy.fullHref}
              className="group flex items-center justify-center gap-2 border-t border-line py-3.5 text-small font-medium text-accent md:py-6"
            >
              <span className="border-b border-transparent transition-colors duration-300 ease-expo group-hover:border-accent">
                {experienceCopy.fullLabel}
              </span>
              <span aria-hidden className="transition-transform duration-300 ease-expo group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
