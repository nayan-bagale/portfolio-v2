import { ContactSection } from "@/components/layout";
import {
  ExperienceSection,
  Hero,
  MarqueeBand,
  OpenSourceSection,
  ProjectsSection,
  SkillsSection,
  WritingSection,
} from "./components";

/** Section order of the home page. */
export function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <OpenSourceSection />
      <WritingSection />
      <ContactSection />
    </>
  );
}
