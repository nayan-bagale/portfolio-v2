import { Accent, Container, Kicker, SectionTitle } from "@/components/ui";
import { ContactSection } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { experience, experienceCopy, experiencePage } from "@/content/experience";
import { CompanyBlock, fullTimeYears, groupByCompany } from "@/modules/home";
import { cn } from "@/lib/cn";

/** Full work history: tagline, counters, then every company and role with details. */
export function ExperiencePage() {
  const groups = groupByCompany(experience);
  const years = fullTimeYears(experience);
  const counters = [
    { value: String(groups.length), label: experiencePage.counters.organizations },
    { value: String(experience.length), label: experiencePage.counters.roles },
    ...(years > 0 ? [{ value: `${years}+`, label: experiencePage.counters.years }] : []),
  ];

  return (
    <>
      <section className="pt-32 pb-20 md:pt-40 md:pb-24">
        <Container size="narrow">
          <Kicker>{experiencePage.kicker}</Kicker>
          <SectionTitle as="h1">
            {experiencePage.title.before}
            <Accent>{experiencePage.title.accent}</Accent>
          </SectionTitle>
          <p className="mt-6 text-lead text-body">{experiencePage.tagline}</p>

          <dl className="mt-8 grid grid-cols-3 border-y border-line md:mt-12">
            {counters.map((counter, index) => (
              <div
                key={counter.label}
                className={cn("flex flex-col py-3.5 md:py-6", index > 0 && "border-l border-line pl-3 md:pl-6")}
              >
                <dt className="order-2 mt-0.5 text-xs text-muted md:mt-1 md:text-small">{counter.label}</dt>
                <dd className="order-1 font-head text-subtitle md:text-title">{counter.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 md:mt-8">
            {groups.map((group, index) => (
              <Reveal key={group.company}>
                <div className={index === 0 ? "[&>article]:border-t-0" : ""}>
                  <CompanyBlock group={group} presentLabel={experienceCopy.present} detailed />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <ContactSection />
    </>
  );
}
