import type { Role } from "@/content/types";
import { PillList } from "@/components/ui";
import { cn } from "@/lib/cn";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Month index (year * 12 + month) of "Mon YYYY", or null for "Now" and anything unreadable. */
function toMonth(text: string): number | null {
  const [mon, year] = text.trim().split(/\s+/);
  const index = MONTHS.indexOf(mon?.slice(0, 3));
  return index >= 0 && year ? Number(year) * 12 + index : null;
}

/** Start and end month of a role. A missing end means the role is current. */
export function parsePeriod(period: string) {
  const [from = "", to = ""] = period.split(/\s*[–-]\s*/);
  const start = toMonth(from);
  const end = toMonth(to);
  return { from: from.trim(), to: to.trim(), start, end, current: end === null };
}

/** Current month index. Computed at build time, so durations update on each deploy. */
export function thisMonth() {
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth();
}

/** "3 months", "1 year", "2 years 1 month". Both ends count, as on LinkedIn (Jul–Aug is 2 months). */
export function formatDuration(start: number, end: number) {
  const total = Math.max(1, end - start + 1);
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (months) parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  return parts.join(" ");
}

/** Text with **keywords** shown in the strong text colour; the rest keeps the surrounding (muted) colour. */
export function Marked({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-medium text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

type Props = {
  role: Role;
  presentLabel: string;
  /** Also show the summary, highlights and stack (the /experience page). */
  detailed?: boolean;
};

/** One position under a company on the experience timeline. Renders an <li>. */
export function RoleCard({ role, presentLabel, detailed = false }: Props) {
  const { from, to, start, end, current } = parsePeriod(role.period);
  const duration = start !== null ? formatDuration(start, end ?? thisMonth()) : null;

  return (
    <li className="group relative pl-7">
      {/* Rail through every dot of this company, same as the open source timeline. */}
      <span aria-hidden className="absolute top-0 -bottom-4 left-[5px] w-0.5 bg-line group-last:bottom-0 md:-bottom-6" />
      <span
        aria-hidden
        className={cn(
          "absolute top-1.5 left-0 size-3 rounded-full border-2",
          current ? "border-accent bg-accent" : "border-line-strong bg-bg",
        )}
      />
      <h4 className="text-lead font-medium text-ink">{role.title}</h4>
      <p className="mt-0.5 text-caption text-muted md:text-small">
        {from} – {current ? presentLabel : to}
        {duration && <> · {duration}</>}
      </p>
      {detailed && (
        <>
          {role.summary && (
            <p className="mt-4 text-small text-muted md:text-base md:leading-[26px]">
              <Marked text={role.summary} />
            </p>
          )}
          {role.highlights && (
            <ul className="mt-4 grid list-disc gap-2 pl-4 text-small text-muted marker:text-line-strong md:pl-[18px] md:text-base md:leading-[26px]">
              {role.highlights.map((item) => (
                <li key={item} className="pl-1 md:pl-0">
                  <Marked text={item} />
                </li>
              ))}
            </ul>
          )}
          <PillList items={role.stack} className="mt-5" />
        </>
      )}
    </li>
  );
}
