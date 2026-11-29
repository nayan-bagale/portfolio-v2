import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { BackToTop, SiteFooter, SiteHeader } from "@/components/layout";
import { SmoothScroll } from "@/components/motion";
import { site, socials } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  // Home page values. Other pages set their own through `pageMetadata()`.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

/* eslint-disable no-restricted-syntax -- the browser theme-color meta tag cannot read CSS tokens */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0e0b" },
  ],
};
/* eslint-enable no-restricted-syntax */

// Runs before first paint: applies the saved theme and marks that JavaScript is on.
const bootScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}document.documentElement.dataset.js="1"`;

// Analytics run only on the live site: Vercel sets VERCEL_ENV to "production" there, and to "preview" or
// nothing on preview deploys and local builds. GA also needs NEXT_PUBLIC_GA_ID (the GA4 measurement ID).
const isLive = process.env.VERCEL_ENV === "production";
const gaId = process.env.NEXT_PUBLIC_GA_ID;

// Person and WebSite schema for search engines. `<` is escaped so the JSON cannot close the script tag.
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: site.role,
      url: site.url,
      image: new URL(site.portrait, site.url).href,
      address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.countryCode },
      sameAs: socials.filter((link) => link.href !== site.cvUrl).map((link) => link.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      publisher: { "@id": `${site.url}/#person` },
    },
  ],
}).replace(/</g, "\\u003c");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute -top-20 left-4 z-[80] rounded-full bg-accent px-3 py-2 text-sm font-semibold text-on-accent focus:top-4"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <BackToTop />
        <SmoothScroll />
        {isLive && <Analytics />}
      </body>
      {isLive && gaId && <GoogleAnalytics gaId={gaId} />}
    </html>
  );
}
