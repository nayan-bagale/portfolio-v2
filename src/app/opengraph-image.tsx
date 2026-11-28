import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.role} in ${site.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * An image cannot read CSS variables, so the dark theme tokens are read from globals.css at build time.
 * The colours stay defined in one place.
 */
async function darkTokens() {
  const css = await readFile(join(process.cwd(), "src/app/globals.css"), "utf8");
  const block = css.match(/:root\[data-theme="dark"\]\s*\{([^}]*)\}/)?.[1] ?? "";
  const token = (name: string) => block.match(new RegExp(`--${name}:\\s*([^;]+);`))?.[1].trim();
  return { bg: token("bg"), card: token("card"), line: token("line"), text: token("text"), muted: token("muted"), accent: token("accent") };
}

type Weight = 500 | 600;

/**
 * The site's fonts as TTF, loaded from Google Fonts at build time like `next/font` does.
 * Only the characters in `text` are downloaded. A failed load falls back to the default font.
 */
async function googleFont(family: string, weight: Weight, text: string) {
  try {
    const query = `family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(`https://fonts.googleapis.com/css2?${query}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return { name: family, data: await (await fetch(url)).arrayBuffer(), weight, style: "normal" as const };
  } catch {
    return null;
  }
}

export default async function Image() {
  const color = await darkTokens();
  const host = new URL(site.url).host.replace(/^www\./, "");
  const label = host.toUpperCase();

  const fonts = (
    await Promise.all([
      googleFont("Space Grotesk", 600, site.name),
      googleFont("Space Grotesk", 500, site.role),
      googleFont("JetBrains Mono", 500, label + site.location),
    ])
  ).filter((font) => font !== null);

  // The same portrait the home page uses, embedded so the image needs no extra request.
  const portrait = await readFile(join(process.cwd(), "public", site.portrait));
  const portraitSrc = `data:image/jpeg;base64,${portrait.toString("base64")}`;

  const mono = { fontFamily: "JetBrains Mono", fontWeight: 500, fontSize: 24, color: color.muted };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background: color.bg,
          color: color.text,
        }}
      >
        {/* Left: label, name and role, location */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, height: "100%" }}>
          <div style={{ ...mono, display: "flex", alignItems: "center", gap: 14, letterSpacing: 5 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: color.accent }} />
            {label}
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Space Grotesk" }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 112, fontWeight: 600, letterSpacing: -4, lineHeight: 1 }}>
              <span>{site.firstName}</span>
              <span>{site.lastName}</span>
            </div>
            <div style={{ fontSize: 48, fontWeight: 500, color: color.accent, marginTop: 24 }}>{site.role}</div>
          </div>

          <div
            style={{
              ...mono,
              display: "flex",
              alignSelf: "flex-start",
              padding: "12px 24px",
              borderRadius: 999,
              border: `2px solid ${color.line}`,
              background: color.card,
            }}
          >
            {site.location}
          </div>
        </div>

        {/* Right: portrait */}
        <img
          src={portraitSrc}
          alt=""
          width={376}
          height={470}
          style={{ objectFit: "cover", borderRadius: 32, border: `2px solid ${color.line}` }}
        />
      </div>
    ),
    // An empty list would also drop the default font, so pass it only when a font loaded.
    { ...size, ...(fonts.length > 0 && { fonts }) },
  );
}
