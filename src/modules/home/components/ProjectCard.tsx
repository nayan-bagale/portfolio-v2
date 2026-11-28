import Image from "next/image";
import { Spotlight } from "@/components/motion";
import type { Project } from "@/content/types";
import { cn } from "@/lib/cn";
import { PillList } from "@/components/ui";
import { PreviewVideo } from "./PreviewVideo";

const linkClass =
  "border-b border-transparent font-mono text-label tracking-[0.12em] text-accent uppercase transition-colors duration-300 hover:border-accent";

/** Browser-style frame around the project's video or GIF, or a placeholder until the file exists. */
function PreviewFrame({ preview, name, featured }: { preview: NonNullable<Project["preview"]>; name: string; featured: boolean }) {
  return (
    <div
      className={cn(
        // On phones the preview sits above the text.
        "relative overflow-hidden rounded-2xl border max-md:order-first max-md:rounded-xl",
        featured ? "border-bg/15 bg-bg/5" : "border-line bg-bg",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-1.5 border-b px-3 py-2 md:px-4 md:py-3",
          featured ? "border-bg/15" : "border-line",
        )}
      >
        {[0, 1, 2].map((dot) => (
          <i key={dot} className={cn("size-2 rounded-full", featured ? "bg-bg/25" : "bg-line-strong")} aria-hidden />
        ))}
        <span className={cn("ml-auto font-mono text-label", featured ? "text-bg/50" : "text-muted")}>
          {name.toLowerCase()}
        </span>
      </div>
      <div className="relative aspect-[16/10]">
        {preview.video ? (
          <PreviewVideo video={preview.video} label={preview.alt} />
        ) : preview.src ? (
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            unoptimized
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={preview.alt}
            className={cn(
              "absolute inset-3 grid place-items-center rounded-xl border border-dashed",
              featured ? "border-bg/20 text-bg/50" : "border-line-strong text-muted",
            )}
          >
            <span className="font-mono text-micro tracking-[0.15em] uppercase md:text-label">{preview.placeholder}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/** One side project. `featured` uses the dark, inverted card; a `preview` adds a video or GIF frame beside the text. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = Boolean(project.featured);
  const primaryUrl = project.live ?? project.code;
  const badgeClass = cn(
    "grid size-9 place-items-center rounded-full border text-sm transition duration-500 ease-expo group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent",
    featured ? "border-bg/25 text-bg" : "border-line text-ink",
  );

  return (
    <Spotlight
      className={cn(
        "group grid h-full gap-5 rounded-3xl border p-5 transition md:gap-6 md:p-7 duration-500 ease-expo hover:-translate-y-1.5",
        project.preview && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-10",
        featured ? "border-ink bg-ink text-bg" : "border-line bg-card hover:border-line-strong",
      )}
    >
      <div className="relative flex h-full flex-col gap-2.5 md:gap-3">
        <div
          className={cn(
            "flex items-center justify-between font-mono text-label tracking-[0.15em] uppercase",
            featured ? "text-bg/60" : "text-muted",
          )}
        >
          <span>
            /{String(index + 1).padStart(2, "0")} · {project.category}
          </span>
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={badgeClass}
              aria-label={`Open ${project.name}`}
            >
              ↗
            </a>
          ) : (
            <span className={badgeClass} aria-hidden>
              ↗
            </span>
          )}
        </div>
        <h3 className="mt-2 font-head text-card-title md:mt-5">{project.name}</h3>
        <p className={cn("text-caption md:text-small", featured ? "text-bg/75" : "text-body")}>
          {project.description}
        </p>
        {(project.live || project.code) && (
          <div className="flex gap-4">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Live ↗
              </a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Code ↗
              </a>
            )}
          </div>
        )}
        <PillList items={project.stack} tone={featured ? "inverse" : "default"} className="mt-auto pt-3" />
      </div>
      {project.preview && <PreviewFrame preview={project.preview} name={project.name} featured={featured} />}
    </Spotlight>
  );
}
