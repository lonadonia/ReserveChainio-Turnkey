"use client";

import { useEffect } from "react";

/**
 * Marks the document while the page is scrolled so the sticky header can
 * condense and gain elevation.
 *
 * The flag lands on the document element only — never on server-rendered page
 * content — so it cannot race the hydration of a streamed route segment.
 * Scroll reveals are handled entirely in CSS by `animation-timeline: view()`.
 */
export function InteractionLayer() {
  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;

    const sync = () => {
      frame = 0;
      root.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      delete root.dataset.scrolled;
    };
  }, []);

  return null;
}
