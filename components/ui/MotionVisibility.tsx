"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionVisibility() {
  const path = usePathname();

  useEffect(() => {
    const visible = new Set<Element>();
    const update = (node: Element) => {
      node.toggleAttribute("data-motion-paused", document.hidden || !visible.has(node));
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(entries => {
          for (const { target, isIntersecting } of entries) {
            if (isIntersecting) visible.add(target);
            else visible.delete(target);
            update(target);
          }
        })
      : null;

    // Observe whole timelines so delayed steps and their connecting lines stay in sync.
    const groups = document.querySelectorAll("[data-motion-group], .animate-pulse-glow");
    groups.forEach(node => {
      if (observer) observer.observe(node);
      else visible.add(node);
    });
    const refresh = () => groups.forEach(update);
    if (!observer || document.hidden) refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", refresh);
      groups.forEach(node => node.removeAttribute("data-motion-paused"));
    };
  }, [path]);

  return null;
}
