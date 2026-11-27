import type { Metadata } from "next";
import { ExperiencePage } from "@/modules/experience";
import { experiencePage } from "@/content/experience";

export const metadata: Metadata = {
  title: experiencePage.metaTitle,
  description: experiencePage.metaDescription,
};

export default function Page() {
  return <ExperiencePage />;
}
