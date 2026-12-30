"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = [
  "trial",
  "progo-principles",
  "problem",
  "why-progo",
  "solution",
  "how-it-works",
  "features",
  "pricing",
  "faq",
  "contact",
] as const;

export function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    if (elements.length === 0) return;

    // A tall mobile section may never reach a ratio threshold. Track a thin
    // horizontal strip below the header, sized from the viewport height.
    let observer: IntersectionObserver;
    function observe() {
      observer?.disconnect();
      const height = document.documentElement.clientHeight;
      const line = Math.min(height - 2, Math.max(120, Math.round(height * 0.32)));
      observer = new IntersectionObserver(() => {
        const section = elements.find(el => {
          const rect = el.getBoundingClientRect();
          return rect.top <= line && rect.bottom > line;
        });
        setActive(section ? "#" + section.id : null);
      }, { rootMargin: "-" + line + "px 0px -" + (height - line - 1) + "px 0px" });
      elements.forEach(el => observer.observe(el));
    }

    // Deferred sections can change height during a long anchor scroll.
    // Re-align once after scrolling settles, unless the visitor takes over.
    let pending: HTMLElement | null = null;
    let timer: number;
    function cancel() {
      window.clearTimeout(timer);
      pending = null;
    }
    function align() {
      const target = pending;
      cancel();
      if (!target || location.hash !== "#" + target.id) return;
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
      if (Math.abs(target.getBoundingClientRect().top - margin) > 2) {
        target.scrollIntoView({ block: "start" });
      }
    }
    function settle() {
      if (!pending) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(align, 350);
    }
    function track(hash: string) {
      cancel();
      if (hash !== "#pricing" && hash !== "#contact") return;
      pending = document.getElementById(hash.slice(1));
      settle();
    }
    function onClick(event: MouseEvent) {
      if (event.button || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (link && link.origin === location.origin && link.pathname === location.pathname) track(link.hash);
    }
    function onHash() { track(location.hash); }
    observe();
    onHash();
    window.addEventListener("resize", observe);
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    document.addEventListener("scrollend", align);
    window.addEventListener("scroll", settle, { passive: true });
    const interrupts = ["wheel", "touchstart", "pointerdown", "keydown"];
    interrupts.forEach(type => window.addEventListener(type, cancel, { passive: true }));
    return () => {
      cancel();
      observer.disconnect();
      window.removeEventListener("resize", observe);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("scrollend", align);
      window.removeEventListener("scroll", settle);
      interrupts.forEach(type => window.removeEventListener(type, cancel));
    };
  }, [enabled]);

  return active;
}
