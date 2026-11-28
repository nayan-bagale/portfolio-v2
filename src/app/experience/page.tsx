import type { Metadata } from "next";
import { ExperiencePage } from "@/modules/experience";
import { experiencePage } from "@/content/experience";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: experiencePage.metaTitle,
  description: experiencePage.metaDescription,
  path: "/experience",
});

export default function Page() {
  return <ExperiencePage />;
}
