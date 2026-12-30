"use client";

import logoImage from "@/public/header-progo.jpg";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ViewCounter } from "@/components/ui/ViewCounter";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { LINKS, NAV_ITEMS, MAIN_NAV_ITEMS } from "@/lib/constants";
import { useActiveSection } from "@/lib/use-active-section";

export function Header() {
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const home = usePathname() === "/";
  const active = useActiveSection(home);
  const t = useTranslations("nav");
  const labels = useTranslations("header");
  const common = useTranslations("common");

  function close() {
    setOpen(false);
    setPlatform(false);
  }

  useEffect(() => {
    function scroll() { setScrolled(window.scrollY > 8); }
    function outside(e: PointerEvent) {
      if (!(e.target instanceof Element && e.target.closest("header"))) close();
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);

  function item({key, href}: typeof NAV_ITEMS[number] | typeof MAIN_NAV_ITEMS[number]) {
    const current = home && active === href;
    return (
      <Link prefetch={false} key={key} href={"/" + href} onClick={close}
        aria-current={current ? "location" : undefined}
        className={`block whitespace-nowrap py-3 transition-colors hover:text-[#006dc5] max-[1120px]:aria-[current=location]:text-[#006dc5] ${current ? "text-[#006dc5]" : ""}`}>
        {key === "features" || key === "pricing" || key === "contact" ? labels(key) : t(key)}
      </Link>
    );
  }

  return (
    <header onKeyDown={e => { if (e.key === "Escape") close(); }}
      className={`fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 text-[#082e51] backdrop-blur-xl transition-shadow ${scrolled ? "bg-white/[0.99] shadow-[0_6px_26px_#052c501a]" : "bg-white"}`}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-1 px-2 min-[365px]:px-4 sm:px-8 lg:h-20 xl:px-14">
        <Link prefetch={false} href="/" onClick={close} className="relative block aspect-[800/260] w-[90px] min-[365px]:w-[112px] shrink-0 overflow-hidden mix-blend-multiply sm:w-[146px] xl:w-40">
          <Image src={logoImage.src} alt="ProGo" width={1024} height={1024} priority unoptimized
            className="absolute top-[-134.6%] left-[-15.5%] w-[128%] max-w-none contrast-[1.05]"
            style={{clipPath:"polygon(12% 34%, 91% 34%, 91% 52%, 39% 52%, 39% 60%, 12% 60%)"}} />
        </Link>
        <nav className="contents">
        <div className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[80dvh] overflow-auto border-t border-slate-100 bg-white px-6 py-3 max-md:pt-16 font-medium shadow-xl min-[1120px]:static min-[1120px]:flex min-[1120px]:items-center min-[1120px]:gap-4 min-[1120px]:overflow-visible min-[1120px]:border-0 min-[1120px]:bg-transparent min-[1120px]:p-0 min-[1120px]:shadow-none xl:gap-6 2xl:gap-9`}>
          <div className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPlatform(false); }}>
            <button type="button" aria-expanded={platform} onClick={() => setPlatform(!platform)}
              className="flex cursor-pointer items-center gap-2 py-3 transition-colors hover:text-[#006dc5]">
              {labels("platform")}
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className={platform ? "rotate-180" : ""}><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5"/></svg>
            </button>
            {platform && <div className="bg-white px-5 text-sm min-[1120px]:absolute min-[1120px]:top-full min-[1120px]:left-0 min-[1120px]:min-w-52 min-[1120px]:rounded-2xl min-[1120px]:border min-[1120px]:border-slate-100 min-[1120px]:py-2 min-[1120px]:shadow-xl">{NAV_ITEMS.map(item)}</div>}
          </div>
          {MAIN_NAV_ITEMS.map(item)}
        </div>
          {home && <div className={open ? "max-md:absolute max-md:top-full max-md:left-6 max-md:mt-3" : "hidden md:block"}><ViewCounter /></div>}
        </nav>
        <div className="flex items-center gap-1 sm:gap-5">
          <div onClick={close}><LanguageSwitcher /></div>
          <a href={LINKS.platform} target="_blank" rel="noopener noreferrer" onClick={close}
            className="flex h-10 items-center gap-3 whitespace-nowrap rounded-xl bg-[#006ecb] px-3 text-sm font-semibold text-white shadow-[0_4px_12px_#0078d42b] transition-colors hover:bg-[#005bab] sm:h-[46px] sm:px-6 sm:text-base">
            {labels("login")}
            <svg className="hidden sm:block" width="18" height="18" viewBox="0 0 18 18" aria-hidden><path d="M2 9h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/></svg>
          </a>
          <button type="button" aria-label={common("toggleMenu")} aria-expanded={open} onClick={() => setOpen(!open)} className="grid size-10 place-items-center min-[1120px]:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden><path d={open ? "M5 5l14 14M5 19L19 5" : "M3 6h18M3 12h18M3 18h18"} stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
