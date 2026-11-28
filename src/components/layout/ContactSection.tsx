import Image from "next/image";
import { Accent, Button, Kicker } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { contact } from "@/content/home";
import { contactHref, site } from "@/content/site";

/** mailto link that opens the visitor's mail app with the subject and body already filled in. */
const mailtoHref = (email: string) => {
  const { subject, body } = contact.emailTemplate;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

/** Dark closing block with the portrait and the contact buttons. */
export function ContactSection() {
  return (
    <section id="contact" className="px-4 pt-12 md:px-6 md:pt-0">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-4 py-12 text-center text-bg md:px-6 md:py-20 lg:mx-auto lg:max-w-288 lg:px-16 lg:py-16 lg:text-left">
          <div
            className="pointer-events-none absolute -inset-[40%]"
            style={{
              background:
                "radial-gradient(40% 40% at 50% 50%, color-mix(in srgb, var(--accent) 35%, transparent), transparent 70%)",
            }}
            aria-hidden
          />
          <div className="relative mx-auto grid justify-items-center gap-6 md:gap-8 lg:max-w-230 lg:grid-cols-[minmax(0,320px)_1fr] lg:items-center lg:justify-items-start lg:gap-14">
            <Image
              src={contact.photo.src}
              alt={contact.photo.alt}
              width={800}
              height={1000}
              sizes="(min-width: 1024px) 320px, (min-width: 768px) 200px, 144px"
              className="size-50 rounded-full border-[3px] border-accent object-cover object-[50%_20%] shadow-[0_0_0_10px_color-mix(in_srgb,var(--accent)_18%,transparent)] max-md:size-36 lg:aspect-[4/5] lg:h-auto lg:w-full lg:rounded-2xl lg:object-top"
            />
            <div>
              <Kicker className="justify-center text-bg/60 lg:justify-start">{contact.kicker}</Kicker>
              <h2 className="font-head text-title">
                {contact.title.before}
                <Accent>{contact.title.accent}</Accent>
              </h2>
              <p className="mx-auto mt-4 max-w-intro md:mt-6 text-lead text-bg/70 lg:mx-0">
                {contact.text}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-2.5 md:mt-9 md:gap-3 lg:justify-start">
                <Button href={contactHref} tone="inverse">
                  {contact.primaryCta}
                </Button>
                {site.cvUrl && (
                  <Button href={site.cvUrl} variant="ghost" tone="inverse">
                    {contact.cvCta}
                  </Button>
                )}
              </div>
              {/* Email as a quiet text line under the two buttons, so the address is visible and easy to copy. */}
              {site.email && (
                <p className="mt-5 text-caption text-bg/60 md:mt-6 md:text-sm">
                  {contact.emailLead}{" "}
                  <a
                    href={mailtoHref(site.email)}
                    className="font-medium text-bg underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-300 ease-expo hover:text-accent"
                  >
                    {site.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
