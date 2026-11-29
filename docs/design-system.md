# Design system

Warm, editorial, engineering-flavoured. Parchment and ink with one rust accent. All values live in
`src/app/globals.css`; components only reference tokens.

## Colour tokens

| Token (CSS var)   | Tailwind name   | Light       | Dark        | Use                                            |
| ----------------- | --------------- | ----------- | ----------- | ---------------------------------------------- |
| `--bg`            | `bg`            | `#FAF7F2`   | `#0F0E0B`   | Page background                                |
| `--card`          | `card`          | `#F5F2EB`   | `#191714`   | Cards, strips, raised surfaces                 |
| `--line`          | `line`          | `#E7E5E4`   | `#2B2824`   | Hairline borders, dividers                     |
| `--line-strong`   | `line-strong`   | `#D6D3D1`   | `#44403C`   | Hover borders, ghost button border             |
| `--text`          | `ink`           | `#1C1917`   | `#F5F2EB`   | Headings, primary text                         |
| `--body`          | `body`          | `#44403C`   | `#D6D3D1`   | Paragraphs, list text                          |
| `--muted`         | `muted`         | `#6F6863`   | `#A8A29E`   | Labels, meta, captions. Keep at least 4.5:1 on `--bg` and `--card` |
| `--accent`        | `accent`        | `#C2410C`   | `#FD6B36`   | Rust highlight: links, kicker dot, primary CTA |
| `--on-accent`     | `on-accent`     | `#FFF7ED`   | `#1C1917`   | Text on an accent surface                      |
| `--accent-soft`   | `accent-soft`   | accent 12%  | accent 14%  | Glows (hero, card spotlight)                   |
| `--moss`          | `moss`          | `#137537`   | `#79DB8D`   | Status dot, code strings. Keep at least 4.5:1 on `--card` |
| `--dot-close`, `--dot-minimize`, `--dot-zoom` | `dot-close`, `dot-minimize`, `dot-zoom` | `#FF5F57`, `#FEBC2E`, `#28C840` | same | macOS window buttons in the hero code card and the project preview frame, on hover only |
| `--header-blur`   | (use `var()`)   | bg 85%      | bg 80%      | Frosted header and back-to-top                 |

Use them as Tailwind utilities: `bg-card`, `text-muted`, `border-line`, `text-accent`, `bg-ink`.
Opacity modifiers work: `text-bg/70`, `border-on-accent/30`.

## Light and dark: how to style for both

One class serves both themes because the token value changes, not the class.

| Situation                         | Classes                                                                  |
| --------------------------------- | ------------------------------------------------------------------------ |
| Default surface                   | `bg-bg text-ink`                                                         |
| Card                              | `border border-line bg-card`, hover `hover:border-line-strong`           |
| Paragraph on a card               | `text-body`                                                              |
| Label / meta                      | `text-muted`                                                             |
| Accent-filled surface             | `border-accent bg-accent text-on-accent`, secondary `text-on-accent/80`  |
| Inverted surface (contact block)  | `bg-ink text-bg`, secondary `text-bg/70`, border `border-bg/25`          |
| Controls on inverted surface      | `<Button tone="inverse">`, `<Pill tone="inverse">`                       |
| Controls on accent surface        | `<Pill tone="onAccent">`                                                 |

Rules:

- Do not use `dark:` utilities, `prefers-color-scheme` in components, or hex values in components.
- An inverted surface is dark in light mode and light in dark mode. That is intended; always pair
  `bg-ink` with `text-bg`.
- Accent text on `bg-bg`/`bg-card` and `on-accent` text on `bg-accent` are the tested contrast pairs.
  Do not put `text-muted` on `bg-accent` or `bg-ink`.
- Shadows use a fixed warm black (`rgb(28 25 23 / 0.25)`); they are subtle in dark mode by design.

### Adding a token

Add the variable in the light `:root`, the dark `@media` block, and `:root[data-theme="dark"]`, then map it
in `@theme inline` as `--color-<name>: var(--<name>);`.

## Typography

| Role             | Font               | Tailwind      | Typical classes                                                        |
| ---------------- | ------------------ | ------------- | ---------------------------------------------------------------------- |
| Headings         | Space Grotesk      | `font-head`   | `font-head text-title` (the scale class sets weight and tracking)      |
| Body             | Inter              | `font-sans`   | default; `text-base leading-[26px]`                                    |
| Accent word      | Instrument Serif   | `font-serif`  | via `<Accent>`: italic, `text-accent`                                  |
| Labels and code  | JetBrains Mono     | `font-mono`   | `font-mono text-label uppercase tracking-[0.15em]` to `[0.3em]`        |

### Type scale

Every font size comes from one class defined in `@theme` in `src/app/globals.css`. Each class sets size,
line height, tracking and weight together. Headings are fluid (`clamp()`), so they grow smoothly from phone
to desktop and tablets get an in-between size without breakpoints.

**Never write `text-[NNpx]`, `leading-[..]` or `tracking-[-0.03em]` for a size.** Use a class below. To change
a size across the site, change its value in `globals.css`. The only remaining raw size is the 9px subtitle in `Logo`.

| Class              | Size (390px → 1280px) | Line height | Use for                                              |
| ------------------ | --------------------- | ----------- | ---------------------------------------------------- |
| `text-display`     | 40 → 64px             | 1.02        | Hero headline only                                   |
| `text-title`       | 30 → 44px             | 1.1         | `SectionTitle`, page and article `h1`, Contact, mobile menu |
| `text-subtitle`    | 24 → 36px             | 1.2         | Tagline, article `h2`                                |
| `text-card-title`  | 20 → 24px             | 1.25        | Card and row titles (`h3`), marquee words, article `h3` |
| `text-lead`        | 17 → 18px             | 1.65        | Intro paragraphs, article body, PR titles            |
| `text-base`        | 16px                  | 26px        | Body (default)                                       |
| `text-reading`     | 14px phone, 16px from `md` | 22 / 26px | Longer card copy: role summary and bullets, post summary |
| `text-small`       | 15px                  | 24px        | Text inside cards                                    |
| `text-note`        | 14px                  | 22px        | Section header aside, footer text                    |
| `text-caption`     | 13px                  | 20px        | Buttons, chips, footer, code card                    |
| `text-label`       | 11px, weight 500      | 16px        | Mono uppercase labels; add `tracking-*` per use      |
| `text-micro`       | 10px, weight 500      | 14px        | Phone-only labels: hero badge, social chips (`text-micro md:text-label`) |

Heading classes include weight 600 and tracking, so pair them only with `font-head`.

Phones (below `md`, 768px) get smaller values from one `@media` block in `globals.css` that overrides the
variables: `text-display` 34px, `text-card-title` 18px, `text-lead` 14px, `text-small` 14px, `text-reading` 14px, so every paragraph on a phone is 14px
and all sections match. Article body (`.prose-article`) never goes below 16px. Change phone sizes there, not in components.
Buttons (`size="md"`) are also smaller below `md`: `px-5 py-3 text-caption`.

Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty` (set globally). Each heading has at
most one `<Accent>` phrase, placed at the end where possible.

## Shape, spacing, layout

- Radius: cards and the contact block `rounded-3xl` (24px); inner frames and the contact photo `rounded-2xl`;
  icon and logo tiles `rounded-xl`; buttons, pills, chips of the nav `rounded-full`; floating chip `rounded-2xl`.
- Borders are 1px `border-line`. Depth comes from the `bg` → `card` tone shift, not heavy shadows.
- Page gutter and max width: `<Container>` (`max-w-page px-6`; `size="narrow"` uses `max-w-narrow` for reading).
- Width tokens (`--container-*` in `@theme`): `max-w-page` 1200px, `max-w-narrow` 760px, `max-w-intro` 560px for
  intro paragraphs under a title. Other spacing and sizes use the 4px scale (`px-4.5`, `size-50`, `max-w-180`),
  not `[NNpx]` values.
- Section rhythm: home content sections use the `section-y` class (vertical padding 48px phone, 80px from `md`,
  96px from `lg`). On a phone every pair of content sections is 96px apart; the hero, marquee, tagline,
  contact and footer are tuned to the same rhythm (48px for bands and the footer). Section header to content: `mb-10 md:mb-12`. Card grids: `gap-4`. Card padding: `p-5 md:p-7`.
- First section of a page: `pt-32 md:pt-40`, bottom `pb-20 md:pb-24` (hero `pt-32 md:pt-36`) to clear the fixed header.

Breakpoints:

| Name           | Width   | What changes                                               |
| -------------- | ------- | ---------------------------------------------------------- |
| `md`           | 768px   | Desktop nav appears, grids become 2 columns, larger type   |
| `lg`           | 1024px  | Hero, Experience and the contact block become two columns  |
| `xl`           | 1280px  | Skills grid becomes 4 columns                              |

Keep card grids at 2 columns until there is room for cards at least ~270px wide.

## Motion

- Easing: `ease-expo` = `cubic-bezier(0.22, 1, 0.36, 1)` for everything. Exception: CSS scroll timelines
  (`animation-timeline`) use `linear`, since their progress follows the scroll position.
- Durations: colour 300ms; small transforms 400ms; card lift 500ms; reveals 900ms.
- Page scroll is smoothed by Lenis (`<SmoothScroll>`, `lerp: 0.1`, wheel and trackpad only; touch stays native; off on `/blog` and blog posts). It drives the native scroll,
  so sticky elements, scroll events and scroll timelines still work. It turns itself off for reduced motion.
  Scroll from code with `useLenis()`, not `window.scrollTo`, or the jump is instant.
- Tailwind v4 note: `translate`, `rotate` and `scale` are separate CSS properties. Use `transition`
  (covers them) or list them (`transition-[opacity,translate]`); `transition-transform` alone also works
  for these but not for colour.
- Keyframe animations (`@keyframes`, especially infinite or scroll-driven ones) change only `transform`
  and `opacity`, so they run on the compositor. Never animate `box-shadow`, `background-color`, `width`,
  `top` or `margin`. To fade in a colour, put it on a pseudo-element and animate its `opacity`
  (see `PulseDot`'s ring and `.oss-dot::before`). Short hover `transition-colors` are fine.

| Effect                         | How                                                                   |
| ------------------------------ | --------------------------------------------------------------------- |
| Section/card fades up on scroll| wrap in `<Reveal delay={ms}>`; stagger siblings by 100ms              |
| Page-load fade                 | class `fade-up` + `style={{ "--delay": "550ms" }}`                    |
| Headline line rise             | `line-mask` > `line-rise` with `--i` index (see `Hero`)               |
| Words light up on scroll       | `<WordReveal text=… />`                                               |
| Cursor glow on a card          | `<Spotlight>` as the card root                                        |
| Card hover                     | `transition duration-500 ease-expo hover:-translate-y-1.5`            |
| Arrow badge hover              | `group-hover:rotate-45` + accent fill                                 |
| Marquee                        | `<Marquee>`; `animate-marquee` / `animate-marquee-reverse`            |
| Floating chip                  | `animate-float`                                                       |
| Status dot                     | `<PulseDot>` (`animate-pulse-dot`, ring on `::after` with `animate-pulse-ring`) |
| Timeline line fills on scroll  | `.oss-track` > `.oss-fill` + `.oss-dot` with `--r` (see `OpenSourceSection`) |

`prefers-reduced-motion` is handled globally in `globals.css`: animations are cut to an instant and
reveals keep only the fade. New animations must degrade the same way.

## Voice and copy

Plain, first person, specific. Sentence case for headings and buttons. No exclamation marks.
Buttons are verb + object ("Start a conversation", "See my work"). Section kickers are one or two words.
