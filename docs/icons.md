# Site icon and logo

Every place the site's icon or logo appears. When the icon changes, update each row below and keep
this file current.

The icon today is the letter "N" in white (`#FFF7ED`) on an orange square (`#C2410C`, the light theme
`--accent` and `--on-accent` tokens).

## Where it is used

| File | What it is | Shown where | How to change it |
| --- | --- | --- | --- |
| `src/app/icon.svg` | Source icon, 64x64 SVG with rounded corners | Browser tab favicon (modern browsers) | Replace the file. It is the source for the two files below |
| `src/app/favicon.ico` | 16x16 and 32x32 PNGs in one `.ico` | `/favicon.ico`, asked for by older browsers, crawlers and RSS readers | Regenerate (see below) |
| `src/app/apple-icon.png` | 180x180 PNG, square corners | iPhone and iPad home screen, some share sheets | Regenerate (see below). Keep the corners square: iOS rounds them itself, and transparent corners turn black |
| `src/components/ui/Logo.tsx` | The "N" tile drawn in CSS (`bg-accent`, `text-on-accent`, first letter of `site.firstName`) next to the name | Site header, every page | Edit the component. To use an image, swap the `<span>` for `next/image` with the file in `public/` |

Next.js adds the `<link rel="icon">` and `<link rel="apple-touch-icon">` tags for the three files in
`src/app/` on its own. No code references them.

Not using the icon (check these if the new icon should appear there too):

- `src/app/opengraph-image.tsx`: the share image shows a small accent dot, the name, role and portrait.
- There is no web app manifest (`src/app/manifest.ts`). Add one with 192x192 and 512x512 icons if
  the site should be installable.

## Replacing the icon

1. Put the new icon in `src/app/icon.svg` (square viewBox, at least 64x64).
2. Regenerate `favicon.ico` and `apple-icon.png` from it with the command below. It uses `sharp`,
   which ships with Next.js, so nothing is installed. Ask the owner before running it (GUARDRAILS.md).
   If the new SVG has no `rx="16"` on its background, make the background square by hand for the
   Apple icon instead.
3. Update `Logo.tsx` if the header tile should match.
4. Update the colours and description at the top of this file.
5. Run `pnpm check`, then open `/favicon.ico`, `/apple-icon.png` and `/icon.svg` in the browser.

```bash
node -e '
const fs = require("fs");
const sharp = require(require("path").resolve("node_modules/.pnpm/sharp@0.35.5_@types+node@26.6.6/node_modules/sharp"));
const svg = fs.readFileSync("src/app/icon.svg", "utf8");
const square = Buffer.from(svg.replace("rx=\"16\"", "rx=\"0\""));
const rounded = Buffer.from(svg);
(async () => {
  await sharp(square, { density: 720 }).resize(180, 180).png().toFile("src/app/apple-icon.png");
  const sizes = [16, 32];
  const pngs = await Promise.all(sizes.map((s) => sharp(rounded, { density: 720 }).resize(s, s).png().toBuffer()));
  const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(sizes.length, 4);
  let offset = 6 + 16 * sizes.length;
  const entries = pngs.map((png, i) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(sizes[i], 0); e.writeUInt8(sizes[i], 1); e.writeUInt8(0, 2); e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(png.length, 8); e.writeUInt32LE(offset, 12);
    offset += png.length; return e;
  });
  fs.writeFileSync("src/app/favicon.ico", Buffer.concat([header, ...entries, ...pngs]));
})().catch((e) => { console.error(e); process.exit(1); });
'
```

The `sharp` folder name carries its version. If the command cannot find it after a Next.js upgrade,
run `ls node_modules/.pnpm | grep ^sharp@` and use the new name.
