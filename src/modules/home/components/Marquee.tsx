import { Fragment } from "react";
import { cn } from "@/lib/cn";

type Props = {
  items: string[];
  separator?: string;
  reverse?: boolean;
  /** "lg" for the main strip, "sm" for the quieter mono strip. */
  size?: "lg" | "sm";
  className?: string;
};

/** Endless horizontal strip. Pauses on hover. Hidden from screen readers. */
export function Marquee({ items, separator = "✦", reverse = false, size = "lg", className }: Props) {
  return (
    <div className={cn("group overflow-hidden border-line", className)} aria-hidden>
      <div
        className={cn(
          "flex w-max group-hover:[animation-play-state:paused]",
          reverse ? "animate-marquee-reverse" : "animate-marquee",
        )}
      >
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className={cn(
              "flex items-center gap-4 pr-4 whitespace-nowrap md:gap-7 md:pr-7",
              size === "lg"
                ? "font-head text-small font-medium tracking-[-0.02em] md:text-card-title"
                : "font-mono text-caption font-medium tracking-[0.18em] text-muted uppercase md:text-base md:tracking-[0.2em]",
            )}
          >
            {items.map((item) => (
              <Fragment key={item}>
                {item}
                <i className="text-sm text-accent not-italic md:text-lg">{separator}</i>
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
