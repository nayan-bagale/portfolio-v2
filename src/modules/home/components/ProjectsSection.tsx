import { Accent, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./ProjectCard";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "@/components/motion";
import { projects } from "@/content/projects";

export function ProjectsSection() {
  // Projects marked `hidden` stay in content/projects.ts but are not shown.
  const shown = projects.filter((project) => !project.hidden);

  return (
    <section id="projects" className="section-y">
      <Container>
        <SectionHeader
          kicker="Side projects"
          title={
            <>
              Things I&apos;m <Accent>proud</Accent> of building.
            </>
          }
          aside="Building is my favorite way to understand a concept. Each project was a step forward."
        />
        <div className={cn("grid gap-4", shown.length > 1 && "md:grid-cols-2")}>
          {shown.map((project, index) => (
            <Reveal key={project.name} delay={(index % 2) * 100} className={cn(project.preview && "md:col-span-2")}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
