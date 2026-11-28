import { cn } from "@/lib/cn";

/** Green "live" status dot. */
export function PulseDot({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative size-2 shrink-0 animate-pulse-dot rounded-full bg-moss",
        "after:absolute after:inset-0 after:animate-pulse-ring after:rounded-full after:bg-moss after:content-['']",
        className,
      )}
      aria-hidden
    />
  );
}
