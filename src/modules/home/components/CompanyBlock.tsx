import Image from "next/image";
import { PulseDot } from "@/components/ui";
import type { Role } from "@/content/types";
import { RoleCard, formatDuration, parsePeriod, thisMonth } from "./RoleCard";

export type CompanyGroup = {
  company: string;
  legalName?: string;
  location?: string;
  logo?: string;
  roles: Role[];
};

/** Consecutive roles at the same company become one group, newest first as in the content file. */
export function groupByCompany(roles: Role[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];
  for (const role of roles) {
    const last = groups.at(-1);
    if (last?.company === role.company) {
      last.roles.push(role);
      last.legalName ??= role.legalName;
      last.location ??= role.location;
      last.logo ??= role.logo;
    } else {
      const { company, legalName, location, logo } = role;
      groups.push({ company, legalName, location, logo, roles: [role] });
    }
  }
  return groups;
}

/** Whole years worked in non-internship roles. Computed at build time. */
export function fullTimeYears(roles: Role[]) {
  const months = roles
    .filter((role) => !/intern/i.test(role.type))
    .reduce((sum, role) => {
      const { start, end } = parsePeriod(role.period);
      return start === null ? sum : sum + (end ?? thisMonth()) - start + 1;
    }, 0);
  return Math.floor(months / 12);
}

type Props = {
  group: CompanyGroup;
  presentLabel: string;
  /** Show each role's summary, highlights and stack (the /experience page). */
  detailed?: boolean;
};

/** Company header (logo, name, location, total time, Present badge) and its positions. */
export function CompanyBlock({ group, presentLabel, detailed = false }: Props) {
  const periods = group.roles.map((role) => parsePeriod(role.period));
  const starts = periods.map((p) => p.start).filter((n): n is number => n !== null);
  const current = periods.some((p) => p.current);
  const end = current ? thisMonth() : Math.max(...periods.map((p) => p.end ?? 0));
  const total = starts.length ? formatDuration(Math.min(...starts), end) : null;
  const initials = group.company
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="border-t border-line py-6 md:py-10">
      <div className="flex items-start gap-3 md:gap-4">
        <div className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-card md:size-14 md:rounded-[14px]">
          {group.logo ? (
            <Image src={group.logo} alt={`${group.company} logo`} width={56} height={56} className="size-full object-cover" />
          ) : (
            <span aria-hidden className="font-head text-card-title text-muted">
              {initials}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-head text-card-title">{group.company}</h3>
          <p className="mt-0.5 text-caption text-muted md:mt-1 md:text-small">
            {[group.legalName, group.location, total].filter(Boolean).join(" · ")}
          </p>
        </div>
        {current && (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-card px-2 py-0.5 text-xs font-medium text-muted md:gap-2 md:px-2.5 md:py-1 md:text-caption">
            <PulseDot />
            {presentLabel}
          </span>
        )}
      </div>
      <ol className="mt-4 ml-3 grid gap-4 md:mt-6 md:ml-5 md:gap-6">
        {group.roles.map((role) => (
          <RoleCard key={`${role.title}-${role.period}`} role={role} presentLabel={presentLabel} detailed={detailed} />
        ))}
      </ol>
    </article>
  );
}
