"use client";

import type Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Height of the fixed header, so sections don't hide underneath it */
const HEADER_OFFSET = 72;

/** Scrolls to a section by id, smoothly when Lenis is running. */
export function scrollToId(id: string, opts: { focus?: boolean } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = window.__lenis;
  if (lenis && !prefersReducedMotion()) {
    // Lenis already honours the section's scroll-margin-top (set in globals.css)
    lenis.scrollTo(el, { duration: 1.2 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
  history.replaceState(null, "", `#${id}`);
  if (opts.focus !== false) {
    // Move keyboard focus to the section so screen readers and Tab follow along
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}

export function lockScroll(locked: boolean) {
  const lenis = window.__lenis;
  if (locked) {
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  } else {
    lenis?.start();
    document.documentElement.style.overflow = "";
  }
}
