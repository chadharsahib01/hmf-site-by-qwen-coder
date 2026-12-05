/**
 * useLenis.js — Smooth-scrolling via Lenis, synced with Framer Motion's
 * scroll loop. Disabled automatically for users who prefer reduced motion.
 */
import { useEffect } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";

export default function useLenis() {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return; // respect accessibility preference

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Expose globally so nav/footer anchor links can animate scrolls
    window.__lenis = lenis;

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [prefersReduced]);
}

/** Programmatically scroll to a section id using Lenis when available. */
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset: -70 });
  } else {
    el.scrollIntoView({ behavior: "smooth" });
  }
}
