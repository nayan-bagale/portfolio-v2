"use client";

import { useEffect, useRef } from "react";
import type { PreviewVideoSource } from "@/content/types";

/**
 * Silent looping clip inside the project preview frame. Nothing downloads until the frame scrolls into view;
 * it plays while visible and pauses off screen. With reduced motion it never plays, so only the poster shows.
 */
export function PreviewVideo({ video, label }: { video: PreviewVideoSource; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const sync = () => {
      if (visible && !reduced.matches) {
        // Autoplay can still be refused (low power mode); the poster then stays, which is fine.
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return (
    <video
      ref={ref}
      aria-label={label}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="none"
      className="absolute inset-0 size-full object-cover object-top"
    >
      <source src={video.webm} type="video/webm" />
      {video.mp4 && <source src={video.mp4} type="video/mp4" />}
    </video>
  );
}
