import type { Metadata } from "next";
import { Accent, Container, Kicker, SectionTitle } from "@/components/ui";
import { BookingEmbed } from "@/modules/book";
import { booking, pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: booking.metaTitle,
  description: booking.metaDescription,
  path: booking.href,
});

export default function BookPage() {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-24">
      <Container>
        <Kicker>{booking.kicker}</Kicker>
        <SectionTitle as="h1">
          {booking.title.before}
          <Accent>{booking.title.accent}</Accent>
        </SectionTitle>
        <p className="mt-6 max-w-intro text-lead text-body">{booking.intro}</p>
        <div className="mt-14">
          <BookingEmbed />
        </div>
      </Container>
    </section>
  );
}
