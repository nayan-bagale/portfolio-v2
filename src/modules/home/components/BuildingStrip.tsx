import { PulseDot } from "@/components/ui";
import type { CurrentlyBuilding } from "@/content/types";

/** Slim "Currently building" row under the projects grid. Stacks on phones, one line from `md`. */
export function BuildingStrip({ item }: { item: CurrentlyBuilding }) {
  return (
    <div className="mt-4 flex flex-col gap-2 rounded-3xl border border-line bg-card px-5 py-4 md:flex-row md:items-center md:gap-5 md:px-7">
      <span className="flex shrink-0 items-center gap-2.5 font-mono text-label tracking-[0.15em] text-muted uppercase">
        <PulseDot className="motion-reduce:animate-none motion-reduce:after:animate-none" />
        {item.label}
      </span>
      <p className="text-caption text-ink md:text-small">{item.text}</p>
      <div className="flex flex-wrap items-center gap-x-5 md:ml-auto md:shrink-0">
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center text-caption font-medium text-accent transition-colors duration-300 ease-expo hover:text-ink"
          >
            {item.linkLabel} ↗
          </a>
        )}
        <span className="font-mono text-label text-muted">
          {item.updatedLabel} {item.updatedAt}
        </span>
      </div>
    </div>
  );
}
