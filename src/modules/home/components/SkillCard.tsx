import { Icon } from "@/components/ui";
import type { SkillGroup } from "@/content/types";
import { cn } from "@/lib/cn";
import { PillList } from "@/components/ui";

/** One skill group. `featured` fills the card with the accent colour. */
export function SkillCard({ skill, index }: { skill: SkillGroup; index: number }) {
  const featured = Boolean(skill.featured);
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-3xl border p-5 transition md:min-h-80 md:p-7 duration-500 ease-expo hover:-translate-y-1.5",
        featured ? "border-accent bg-accent text-on-accent" : "border-line bg-card hover:border-line-strong",
      )}
    >
      <span className={cn("absolute top-5 right-5 font-mono md:top-7 md:right-7 text-xs", featured ? "text-on-accent/80" : "text-muted")}>
        /{String(index + 1).padStart(2, "0")}
      </span>
      <span
        className={cn(
          "mb-6 grid size-10 place-items-center rounded-xl border md:mb-14 md:size-12",
          featured ? "border-on-accent/30 text-on-accent" : "border-line text-accent",
        )}
      >
        <Icon name={skill.icon} className="size-5" />
      </span>
      <h3 className="mb-2 font-head text-card-title">{skill.title}</h3>
      <p className={cn("text-small", featured ? "text-on-accent/80" : "text-body")}>{skill.description}</p>
      <PillList items={skill.items} tone={featured ? "onAccent" : "default"} className="mt-auto pt-4 md:pt-6" />
    </div>
  );
}
