# Component catalogue

Import from the folder barrel: `import { Button, Pill } from "@/components/ui"`.
"Client" means the file has `"use client"`.

## UI (`src/components/ui`)

| Component      | Props                                                                                   | Notes                                                         |
| -------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `Accent`       | `children`                                                                              | Italic serif accent word inside a heading                     |
| `Button`       | `href`, `variant: "primary" \| "ghost"`, `tone: "default" \| "inverse"`, `size: "md" \| "sm"`, `arrow: "up-right" \| "down" \| "none"`, `className` | Always a link. `/…` → `next/link`; `http…` opens a new tab |
| `Container`    | `size: "wide" \| "narrow"`, div props                                                   | Page width and gutter                                         |
| `Icon`         | `name: IconName`, `className`                                                           | Paths in `src/lib/icons.ts` (Phosphor, 256 viewBox)           |
| `Kicker`       | `children`, `className`                                                                 | Renders `// LABEL` with the accent dot                        |
| `Logo`         | none                                                                                    | Monogram + name, links home                                   |
| `Pill`         | `tone: "default" \| "onAccent" \| "inverse"`, `children`                                | Mono uppercase tag                                            |
| `PillList`     | `items: string[]`, `tone`, `className`                                                  | Wrapping row of `Pill`                                        |
| `PulseDot`     | `className`                                                                             | Green status dot                                              |
| `SectionTitle` | `as: "h1" \| "h2"`, `className`, `children`                                             | Large heading; use `as="h1"` on non-home pages                |
| `SocialLinks`  | `links: SocialLink[]`, `className`                                                      | Pill links, open in a new tab                                 |
## Motion (`src/components/motion`) — all client

| Component    | Props                              | Notes                                                   |
| ------------ | ---------------------------------- | ------------------------------------------------------- |
| `Reveal`     | `delay` (ms), `className`          | Fade-up once on scroll. Renders a wrapping `div`        |
| `SmoothScroll` | none                             | Lenis smooth scrolling for the whole page (wheel and trackpad; touch stays native). Off on `/blog` and blog posts. Mounted once in `app/layout.tsx`. Use `useLenis()` from `lenis/react` to scroll in code or to `stop()`/`start()` while a menu locks the page |
| `Spotlight`  | `className`                        | Card root with cursor glow; is `relative overflow-hidden` |
| `WordReveal` | `text`, `className`                | Paragraph whose words light up while scrolling          |

Because `Reveal` adds a wrapper, cards inside grids should be `h-full`.

## Layout (`src/components/layout`)

| Component        | Data source                         | Notes                                                    |
| ---------------- | ----------------------------------- | -------------------------------------------------------- |
| `SiteHeader`     | `content/site.ts` (`nav`)           | Client. In `layout.tsx`. One underline whose position is tied to the scroll: it sits under the link of the section crossing a line 35% down the screen and glides to the next link over the last 360px before that section arrives (owner-approved scroll listener, rAF, transform only). On `/blog` it sits under Writing, on `/experience` under Experience. Right side: only `ThemeToggle` (and the menu button on phones); the status line and "Book a call" button were removed by the owner. The bar and the phone menu render the same `nav` list (ending with Contact), so no link is missing on any screen |
| `SiteFooter`     | `content/site.ts`                   | In `layout.tsx`. The bottom row has the copyright and, when `site.previousVersion.url` is set, a "Previous version ↗" link to the old portfolio (new tab) |
| `BackToTop`      | none                                | Client. In `layout.tsx`                                  |
| `ThemeToggle`    | none                                | Client. Sets `data-theme`, saves to localStorage. Round icon button with `border-line`; `border-line-strong` and `bg-card` on hover |
| `ContactSection` | `content/home.ts` (`contact`)       | `id="contact"`; inverted surface with the portrait. Buttons: Book a call and View CV (opens `site.cvUrl` in a new tab), then a `mailto:` line with the address when `site.email` is set. Used by home and blog pages |

## Book module (`src/modules/book`)

Public entry: `import { BookingEmbed } from "@/modules/book"`. Used only by `src/app/book/page.tsx`.

| Component      | Data source                   | Notes                                                                                     |
| -------------- | ----------------------------- | ----------------------------------------------------------------------------------------- |
| `BookingEmbed` | `content/site.ts` (`booking`) | Client. Cal.com `BookerEmbed` from `@calcom/atoms`. Imports Cal's global CSS, so keep it on this page only. Needs `apiUrl` or it calls this site's `/atoms` routes. Wrapped in `.booking-embed`; `globals.css` maps Cal's `--cal-*` colours to our tokens (through `--site-*`, because Cal redefines `--card`, `--accent`) so it follows light and dark |

## Home module (`src/modules/home`)

Public entry: `import { HomePage, CompanyBlock, groupByCompany, fullTimeYears } from "@/modules/home"`.
Parts live in `components/`.

| Component       | Props                                              | Notes                                              |
| --------------- | -------------------------------------------------- | -------------------------------------------------- |
| `BuildingStrip` | `item: CurrentlyBuilding`                          | Slim "Currently building" row under the projects grid: `PulseDot` (no pulse with reduced motion), mono label, one line, optional link (hidden when `link` is empty, new tab, 40px tap target) and "Updated <date>". Stacks on phones, one row from `md`. Data: `currentlyBuilding` in `content/projects.ts` |
| `CodeCard`      | `filename`, `name`, `entries: CodeEntry[]`         | Editor-style object printout (hero). Window buttons turn red, yellow and green while the card is hovered |
| `CompanyBlock`  | `group: CompanyGroup`, `presentLabel`, `detailed?` | Company header (logo or initials, name, location · total time, Present badge) and its `RoleCard`s. `detailed` shows each role's summary, highlights and stack. Same file: `groupByCompany(roles)`, `fullTimeYears(roles)` |
| `FloatingChip`  | `icon`, `label`, `value`, `className` (position)   | Absolutely positioned; parent must be `relative`   |
| `Marquee`       | `items`, `separator`, `reverse`, `size: "lg" \| "sm"`, `className` | `aria-hidden`; pauses on hover       |
| `PreviewVideo`  | `video: PreviewVideoSource`, `label`               | Client. Silent looping clip for the preview frame: `preload="none"`, plays only while on screen (IntersectionObserver), poster only with reduced motion. Used by `ProjectCard` |
| `ProjectCard`   | `project: Project`, `index`                        | `project.featured` → inverted card. `project.preview` → browser frame beside the text from `lg` (stacked below that), card spans both columns. The frame's window buttons turn red, yellow and green while the frame is hovered, and its address bar shows the host of `project.live` as plain text (the name when there is no live link). Shows `preview.video` (`PreviewVideo`), else the `preview.src` GIF, else a dashed placeholder with `preview.placeholder`. `project.highlights` → bullet list under the description. |
| `RoleCard`      | `role: Role`, `presentLabel`, `detailed?`          | One position under a company: `<li>` with rail, dot (accent when current), title and "period · duration"; with `detailed`, also summary, highlights and stack. Also exports `parsePeriod`, `formatDuration`, `thisMonth` and `Marked` (renders `**keyword**` in `text-ink`) |
| `SectionHeader` | `kicker`, `title: ReactNode`, `aside?`             | Opens every section; already wrapped in `Reveal`   |
| `SkillCard`     | `skill: SkillGroup`, `index`                       | `skill.featured` → accent-filled card              |

Sections:

| Component           | Data source                         | Notes                                                    |
| ------------------- | ----------------------------------- | -------------------------------------------------------- |
| `Hero`              | `content/home.ts` (`hero`)          | `id="top"`                                               |
| `MarqueeBand`       | `content/home.ts` (`marquee`)       | Two opposing strips                                      |
| `TaglineSection`    | `content/home.ts` (`tagline`)       | Not on the home page right now (owner removed it); kept for reuse |
| `ExperienceSection` | `content/experience.ts`             | `id="work"`; `CompanyBlock`s without details, then a centered "Full experience →" row link to `/experience` (same style as "All posts" in `WritingSection`). From `lg`: two columns, sticky heading on the left with `experienceCopy.highlight` (one proof line from the latest role, `content/experience.ts`) under it (desktop only). The heading's aside is `experienceCopy.aside` |
| `SkillsSection`     | `content/skills.ts`                 | `id="skills"`                                            |
| `ProjectsSection`   | `content/projects.ts`               | `id="projects"`; skips projects with `hidden: true` (they stay in content); ends with `BuildingStrip` |
| `OpenSourceSection` | `content/open-source.ts`            | `id="open-source"`; PR timeline fills on scroll (`.oss-*` CSS, scroll timeline, no JS) |
| `WritingSection`    | `content/posts.ts`                  | `id="writing"`; prop `limit` (default 3); ends with a centered "All posts →" row link to `/blog` |

Page: `HomePage` (`src/modules/home/HomePage.tsx`), route `/`, no props; defines section order.

## Blog module (`src/modules/blog`)

Public entry: `import { ArticleBody, ArticlePage, BlogIndexPage, PostRow } from "@/modules/blog"`.

| Component       | Route / use    | Props                                              | Notes                                          |
| --------------- | -------------- | -------------------------------------------------- | ---------------------------------------------- |
| `BlogIndexPage` | `/blog`        | `posts: Post[]`                                    |                                                |
| `ArticlePage`   | `/blog/[slug]` | `title`, `topic`, `date?`, `summary?`, `children`  |                                                |
| `ArticleBody`   | inside article | `blocks: PostBlock[]`                              | Renders a local post inside `.prose-article`   |
| `PostRow`       | lists          | `post: Post`                                       | Internal or external link chosen automatically |

## Experience module (`src/modules/experience`)

Public entry: `import { ExperiencePage } from "@/modules/experience"`.

| Component        | Route         | Notes                                                                                   |
| ---------------- | ------------- | --------------------------------------------------------------------------------------- |
| `ExperiencePage` | `/experience` | Narrow column: kicker, title, tagline, counters (organizations, roles, full-time years), then detailed `CompanyBlock`s, then `ContactSection`. Copy in `experiencePage` (`content/experience.ts`) |

## Helper classes from `globals.css`

`line-mask`, `line-rise`, `fade-up`, `reveal`, `tagline-word`, `spotlight`, `wordmark`,
`theme-sun` / `theme-moon`, `prose-article`. Prefer the React wrappers over using `reveal`,
`tagline-word` and `spotlight` directly.
