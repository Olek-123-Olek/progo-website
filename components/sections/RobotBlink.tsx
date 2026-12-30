"use client";

import { useEffect, useRef } from "react";

export function RobotBlink({ children }: { children: React.ReactNode }) {
  const head = useRef<SVGGElement>(null);
  const layer = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);

  useEffect(() => {
    const face = head.current;
    const group = layer.current;
    const pair = eyes.current;
    if (!face || !group || !pair) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = !("IntersectionObserver" in window);
    let timer: number;
    let gesture: Animation | undefined;
    let gestureTimer: number;
    let direction = 1;
    let nextGesture = performance.now() + 4500;
    let animation: Animation | undefined;

    const schedule = () => {
      window.clearTimeout(timer);
      animation?.cancel();
      group.setAttribute("visibility", "hidden");
      if (!inView || document.hidden || reduced.matches) return;
      const delay = 4000 + Math.random() * 4000;
      if (performance.now() + delay >= nextGesture) {
        gestureTimer = window.setTimeout(() => {
          const tilt = direction * (2 + Math.random() * 0.6);
          direction *= -1;
          gesture = face.animate([
            { transform: "none", easing: "ease-in-out" },
            { transform: "translateY(7px) rotate(" + tilt * 0.45 + "deg)", offset: 0.24, easing: "ease-out" },
            { transform: "rotate(" + tilt + "deg)", offset: 0.47, easing: "ease-in-out" },
            { transform: "rotate(" + tilt + "deg)", offset: 0.6, easing: "ease-in-out" },
            { transform: "none" },
          ], 2100);
          nextGesture = performance.now() + 12500;
        }, delay - 380);
      }
      timer = window.setTimeout(blink, delay);
    };

    const blink = () => {
      group.setAttribute("visibility", "visible");
      const closed = "scaleY(0.065)";
      animation = pair.animate([
        { transform: "scaleY(1)", easing: "ease-in" },
        { transform: closed, offset: 100 / 320 },
        { transform: closed, offset: 180 / 320, easing: "ease-out" },
        { transform: "scaleY(1)" },
      ], 320);
      animation.onfinish = schedule;
    };

    function reset() {
      window.clearTimeout(gestureTimer);
      gesture?.cancel();
      nextGesture = performance.now() + 4000;
      schedule();
    }

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(entries => {
          const visible = entries[entries.length - 1].isIntersecting;
          if (visible === inView) return;
          inView = visible;
          reset();
        })
      : null;
    observer?.observe(face.ownerSVGElement ?? face);
    reset();
    reduced.addEventListener("change", reset);
    document.addEventListener("visibilitychange", reset);
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
      animation?.cancel();
      window.clearTimeout(gestureTimer);
      gesture?.cancel();
      reduced.removeEventListener("change", reset);
      document.removeEventListener("visibilitychange", reset);
    };
  }, []);

  return (
    <g ref={head} style={{ transformOrigin: "539px 744px" }}>
      <g clipPath="url(#robot-head)">{children}</g>
      <g ref={layer} visibility="hidden" pointerEvents="none">
      <defs>
        <linearGradient id="visor-tone" x2="0" y2="1">
          <stop stopColor="#191c20" />
          <stop offset="1" stopColor="#0b0e11" />
        </linearGradient>
        <clipPath id="eye-pair">
          {[402, 612].map(x => <rect key={x} x={x} y="462" width="65" height="111" rx="32" />)}
        </clipPath>
      </defs>
      {/* Hide the printed lights only during the blink. Reuse the original eye pixels. */}
      {[398, 608].map(x => <rect key={x} x={x} y="458" width="73" height="119" rx="36" fill="url(#visor-tone)" />)}
      <g ref={eyes} style={{ transformOrigin: "539px 517.5px" }}>
        <g clipPath="url(#eye-pair)">{children}</g>
      </g>
      </g>
    </g>
  );
}
