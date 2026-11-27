import { Marquee } from "./Marquee";
import { marquee } from "@/content/home";

/** Two strips scrolling in opposite directions: tech stack, then companies. */
export function MarqueeBand() {
  return (
    <div>
      <Marquee items={marquee.tech} className="border-y bg-card py-3 md:py-[22px]" />
      <Marquee items={marquee.companies} separator="◆" size="sm" reverse className="border-b py-2.5 md:py-4" />
    </div>
  );
}
