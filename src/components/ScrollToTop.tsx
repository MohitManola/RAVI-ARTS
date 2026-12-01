"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ensures every route navigation on mobile and desktop starts cleanly at the top (y = 0),
 * while respecting explicit hash anchor links (e.g. /services#flex-printing).
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Allow hash links to scroll cleanly to their target section
    if (window.location.hash) {
      return;
    }

    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollTop();
    const rafId = window.requestAnimationFrame(scrollTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname]);

  return null;
}
