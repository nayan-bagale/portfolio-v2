# Content and blog

All text and data are in `src/content`. Components never contain copy. Types are in `types.ts`
(and `home.ts` for hero-specific shapes).

| File            | Exports                                   | Edits you make here                                   |
| --------------- | ----------------------------------------- | ----------------------------------------------------- |
| `site.ts`       | `site`, `socials`, `nav`, `booking`, `contactHref` | Name, SEO title/description, email, CV, old portfolio link (`previousVersion`, footer), profile links, header links (`nav`: one list for the desktop/tablet bar and the mobile menu, ending with Contact), the /book page and its Cal.com link. `contactHref` (hero and contact "Book a call" buttons) points to the Cal.com page (`booking.callUrl`) |
| `home.ts`       | `hero`, `marquee`, `tagline`, `contact`   | Headline, intro, code card, marquee words, tagline, contact block |
| `experience.ts` | `experience: Role[]`                      | Jobs, newest first                                    |
| `skills.ts`     | `skills: SkillGroup[]`                    | Skill cards (`featured: true` fills one with accent)  |
| `projects.ts`   | `projects: Project[]`, `currentlyBuilding` | Side projects (`featured: true` inverts one). `currentlyBuilding`: text, optional `link` (empty hides it) and `updatedAt` of the strip under the projects |
| `posts.ts`      | `posts: Post[]` + helpers                 | Articles, newest first                                |

## Placeholders to replace

- `site.email` adds a line under the contact section buttons: `contact.emailLead` followed by the address
  as a `mailto:` link. Set it to `""` to hide the line. The link pre-fills the subject and body from
  `contact.emailTemplate`; edit the text there.
- `site.cvUrl`, every item in `socials`, `live`/`code` in `projects.ts`, and the Factory Functions `href`
  in `posts.ts` use `example.com` or `your-username`. Search for those strings.

## Hero headline

`hero.headline` is an array of lines; each line is an array of segments. `accent: true` renders the
segment in the italic serif accent:

```ts
headline: [
  [{ text: "I build products" }],
  [{ text: "from " }, { text: "UI", accent: true }, { text: " to " }, { text: "APIs", accent: true }],
]
```

Keep each line short enough to fit the hero column at 84px (about 16 characters).

## Adding a project

```ts
{
  name: "Project name",
  category: "Web app",
  description: "One or two sentences on what it does.",
  highlights: ["…", "…"], // optional bullet list
  stack: ["Next.js", "PostgreSQL"],
  live: "https://…",   // optional
  code: "https://…",   // optional
}
```

The grid is two columns; keep an even number of projects.

### Preview video

A project with `preview` gets a browser frame (16:10) beside its text and spans both columns. For a screen
recording, use a short silent loop instead of a GIF (a GIF is 5 to 10 times larger):

```ts
preview: {
  video: { webm: "/skydock.webm", mp4: "/skydock.mp4", poster: "/skydock-poster.jpg" }, // mp4 optional
  alt: "Screen recording of …",
  placeholder: "Preview coming soon",
},
```

- Files go in `public/`. About 10 seconds, 1280px wide, 30 fps, no audio, 1 to 2 MB.
- `webm` is VP9. `mp4` (H.264, `-movflags +faststart`) is only needed for iPhones older than iOS 17.4.
- Make the poster from the video's first frame so both have the same size:
  `ffmpeg -i clip.webm -frames:v 1 -update 1 -q:v 3 clip-poster.jpg`.
- The clip loads only when the frame nears the screen, pauses off screen, and never plays with reduced motion.

## Blog

Routes: `/blog` (all posts) and `/blog/<slug>` (posts written in this project).
The home page shows the first three posts.

External article:

```ts
{ title: "…", topic: "CSS", date: "Aug 2026", summary: "…", href: "https://medium.com/…" }
```

Article hosted on this site:

```ts
{
  title: "…",
  topic: "React",
  date: "Dec 2026",
  summary: "Shown in lists and as the standfirst.",
  slug: "my-post",
  body: [
    { type: "paragraph", text: "…" },
    { type: "heading", text: "…" },
    { type: "list", items: ["…", "…"] },
    { type: "code", code: "const a = 1;" },
    { type: "quote", text: "…" },
  ],
}
```

- The page is generated at build time and gets its `<title>` and description from the post.
- Typography comes from `.prose-article` in `globals.css` (works in light and dark through tokens).
- New block type: add it to `PostBlock`, handle it in `modules/blog/components/ArticleBody.tsx`, style it under
  `.prose-article` if needed.
- Moving to MDX later: `ArticlePage` takes any `children`, so render MDX inside
  `<div className="prose-article">` and keep the template unchanged.

## SEO

Global metadata is in `src/app/layout.tsx` and reads from `site`. It holds the home page canonical URL
and the Person and WebSite JSON-LD (built from `site` and `socials`).

Every other page builds its metadata with `pageMetadata({ title, description, path })` from
`src/content/site.ts`. It sets the page's own canonical URL, `og:url`, Open Graph and X titles
(`"<title> | Nayan Bagale"`) and points to the shared image. Do not write `openGraph` or `twitter`
by hand: a page object replaces the root one, so the image and site name would be lost.

| File | Output |
| --- | --- |
| `src/app/opengraph-image.tsx` | 1200x630 share image. Reads the dark tokens from `globals.css` and loads Space Grotesk and JetBrains Mono from Google Fonts at build time (falls back to the default font offline). The portrait on the right is `site.portrait` |
| `src/app/twitter-image.tsx` | Re-exports the Open Graph image |
| `src/app/robots.ts` | `/robots.txt` |
| `src/app/sitemap.ts` | `/sitemap.xml`. Lists the main pages and every local blog post. Add new public routes here |
| `public/llms.txt` | Short site summary for AI search tools. Update it when pages change |

The home `h1` starts with the eyebrow pill (`hero.eyebrow`), so it carries the name and role.
Keep one `h1` per page.
