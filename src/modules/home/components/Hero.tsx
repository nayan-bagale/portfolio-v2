import type { CSSProperties } from "react";
import { Accent, Button, Container, PulseDot } from "@/components/ui";
import { SocialLinks } from "@/components/ui";
import { CodeCard } from "./CodeCard";
import { FloatingChip } from "./FloatingChip";
import { hero } from "@/content/home";
import { contactHref, socials } from "@/content/site";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** Opening section: headline, intro, calls to action and the code card. */
export function Hero() {
  return (
    <section id="top" className="relative pt-28 pb-7 md:pt-36 md:pb-16 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 80% 10%, var(--accent-soft), transparent 70%)" }}
        aria-hidden
      />
      <Container className="relative grid items-center gap-12 md:gap-16 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <h1 className="font-head text-display">
            {/* Block-level pill, so the h1's large line height does not add space around it. */}
            <span className="fade-up mb-5 flex w-fit items-center gap-2 rounded-full font-normal border border-line bg-card px-2.5 py-1 font-mono text-micro tracking-[0.14em] text-muted uppercase md:mb-7 md:text-label md:gap-2.5 md:px-3.5 md:py-2 md:tracking-[0.25em]">
              <PulseDot />
              {hero.eyebrow}
            </span>
            {hero.headline.map((line, index) => (
              <span key={index} className="line-mask">
                <span className="line-rise" style={{ "--i": index } as CSSProperties}>
                  {line.map((segment, part) =>
                    segment.accent ? <Accent key={part}>{segment.text}</Accent> : <span key={part}>{segment.text}</span>,
                  )}
                </span>
              </span>
            ))}
          </h1>
          <p className="fade-up mt-5 max-w-intro text-lead text-body md:mt-6" style={delay(550)}>
            {hero.intro}
          </p>
          <div className="fade-up mt-7 flex flex-wrap gap-2.5 md:mt-9 md:gap-3" style={delay(700)}>
            <Button href={contactHref}>{hero.primaryCta}</Button>
            <Button href={hero.secondaryCta.href} variant="ghost" arrow="down">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <SocialLinks links={socials} className="fade-up mt-6 md:mt-7" />
        </div>

        <div className="fade-up relative mx-2 mt-4 mb-12 md:mx-0 md:my-0" style={delay(400)} aria-hidden>
          <CodeCard {...hero.codeCard} />
          <FloatingChip
            icon={<PulseDot />}
            label={hero.chips.current.label}
            value={hero.chips.current.value}
            className="-top-7 -right-1 [animation-delay:-3s] md:-right-3"
          />
          <FloatingChip
            icon={<span className="text-lg text-accent">✦</span>}
            label={hero.chips.openSource.label}
            value={hero.chips.openSource.value}
            className="-bottom-7 -left-1 md:-left-4"
          />
        </div>
      </Container>
    </section>
  );
}
