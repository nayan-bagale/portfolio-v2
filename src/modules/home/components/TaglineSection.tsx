import { Container, Kicker } from "@/components/ui";
import { WordReveal } from "@/components/motion";
import { tagline } from "@/content/home";

/** Large statement whose words light up while scrolling. */
export function TaglineSection() {
  return (
    <section aria-label={tagline.kicker} className="py-12 md:pt-20 md:pb-4 lg:pt-24 lg:pb-8">
      <Container>
        <Kicker>{tagline.kicker}</Kicker>
        <WordReveal
          text={tagline.text}
          className="max-w-[980px] font-head text-subtitle text-balance"
        />
      </Container>
    </section>
  );
}
