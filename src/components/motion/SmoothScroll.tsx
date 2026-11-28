"use client";

import { ReactLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import { usePathname } from "next/navigation";

/**
 * Smooth, eased page scrolling for mouse wheel and trackpad (Lenis). Touch stays native. It drives the
 * browser's own scroll, so sticky elements, scroll events and CSS scroll timelines keep working. Users who
 * prefer reduced motion get normal scrolling (`respectReducedMotion` is on by default).
 */
const options: LenisOptions = {
  lerp: 0.1,
  smoothWheel: true,
  // Phones keep their own native momentum scrolling.
  syncTouch: false,
  autoRaf: true,
  // Anchor links scroll smoothly too. Lenis reads `scroll-margin-top` from globals.css, so targets clear the header.
  anchors: true,
};

/** Pages that keep the browser's normal scrolling: the blog index and every post. */
const isNativeScrollPage = (pathname: string) => pathname === "/blog" || pathname.startsWith("/blog/");

export function SmoothScroll() {
  const pathname = usePathname();
  if (isNativeScrollPage(pathname)) return null;
  return <ReactLenis root options={options} />;
}
