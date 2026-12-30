"use client";

import { useEffect, useRef, useState } from "react";

type Entry = { id: string; title: string };

export function PrivacyNavigation({ title, entries }: { title: string; entries: Entry[] }) {
  const panel = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const sections = entries.map(({id}) => document.getElementById(id));
    const article = panel.current?.nextElementSibling;
    if (!article) return;
    let frame = 0;
    function update() {
      frame = 0;
      const end = article?.getBoundingClientRect().bottom ?? 0;
      const range = window.scrollY + end - Math.min(window.innerHeight - 80, 460);
      setPercent(range <= 0 ? 100 : Math.min(100, Math.max(0, Math.round(100 * window.scrollY / range))));
      const line = Math.max(155, window.innerHeight * .28);
      let id = "";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= line) id = section.id;
      }
      setActive(id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(article);
    update();
    window.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [entries]);

  useEffect(() => {
    const list = panel.current?.querySelector("nav");
    const item = list?.querySelector('[aria-current]');
    if (!list || !item || !list.clientHeight) return;
    const rect = item.getBoundingClientRect();
    const box = list.getBoundingClientRect();
    if (rect.top < box.top || rect.bottom > box.bottom)
      list.scrollTop += rect.top - box.top - box.height / 2;
  }, [active, open]);

  useEffect(() => {
    if (!open) return;
    function close(e: Event) {
      if (!panel.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  return (
    <>
      <div className="privacy-progress" aria-hidden="true">
        <div style={{transform: `scaleX(${percent / 100})`}} />
      </div>
      <aside className="privacy-toc" ref={panel} aria-label={title} onKeyDown={e => {
        if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
      }}>
        <p className="privacy-toc-title">{title}<span>{percent}%</span></p>
        <button ref={toggle} type="button" className="privacy-toggle" aria-expanded={open}
          aria-controls="legal-index" onClick={() => setOpen(!open)}>
          <span>{title}</span><span>{percent}%</span>
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M4 7l6 6 6-6"/></svg>
        </button>
        <nav id="legal-index">
          <ul>{entries.map(({id,title: label}) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a></li>
          ))}</ul>
        </nav>
      </aside>
    </>
  );
}
