"use client";

import panoramaWebp from "@/public/progo-verification.webp";
import panoramaPng from "@/public/progo-verification.png";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import styles from "./PrinciplesMotion.module.css";

const Panorama = createContext<{
  load: boolean;
  onReady: (verified: boolean) => void;
} | null>(null);

export function PrinciplesMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState({ verified: false, open: false });

  useEffect(() => {
    const first = root.current?.querySelector("figure");
    if (!first || !("IntersectionObserver" in window)) {
      setLoad(true);
      return;
    }
    // Both halves share one resource. Start together before the first half appears.
    const margin = window.matchMedia("(min-width: 768px)").matches ? 400 : 700;
    const loader = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      loader.disconnect();
      setLoad(true);
    }, { rootMargin: margin + "px 0px" });
    loader.observe(first);
    return () => loader.disconnect();
  }, []);

  useEffect(() => {
    const node = root.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-entered", "");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    node.querySelectorAll("figure, article").forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function onReady(verified: boolean) {
    const side = verified ? "verified" : "open";
    setReady(prev => prev[side] ? prev : { ...prev, [side]: true });
  }

  return (
    <Panorama.Provider value={{ load, onReady }}>
      <div ref={root} className={styles.motion} data-ready={ready.verified && ready.open ? "" : undefined}>
        {children}
      </div>
    </Panorama.Provider>
  );
}

export function PanoramaImage({ verified, alt }: { verified: boolean; alt: string }) {
  const panorama = useContext(Panorama);
  const [fallback, setFallback] = useState(false);
  const className = verified ? "object-cover object-left" : "object-cover object-right";
  if (!panorama?.load) {
    return (
      <noscript>
        <Image src={panoramaWebp.src} alt={alt} fill unoptimized loading="lazy" className={className} />
      </noscript>
    );
  }
  return (
    <>
      <Image
        src={fallback ? panoramaPng.src : panoramaWebp.src}
        alt={alt}
        fill
        unoptimized
        loading="eager"
        className={className}
        onLoad={event => {
          if (event.currentTarget.naturalWidth > 0) panorama.onReady(verified);
        }}
        onError={() => setFallback(true)}
      />
      {verified && <GateLight />}
    </>
  );
}

function GateLight() {
  return (
    <svg aria-hidden="true" className={styles.gate} viewBox="0 0 992 793" fill="none">
      <path d="M461 187L453 563 M646 187L657 552" stroke="#88ff96" strokeWidth="6" strokeLinecap="round" />
      <circle cx="559" cy="151" r="17" stroke="#91ff87" strokeWidth="5" />
    </svg>
  );
}
