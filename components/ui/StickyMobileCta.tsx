"use client";

import miniRobot from "@/public/progo-tablet-mini.webp";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { Icon } from "@/components/ui/Icon";
import { LINKS } from "@/lib/constants";

import { useConsent } from "@/components/analytics/consent";

const DOWN_DISTANCE = 56;
const UP_DISTANCE = 18;

export function StickyMobileCta() {
  const t = useTranslations("stickyCta");
  const consent = useConsent();
  const [readingDown, setReadingDown] = useState(false);
  const [pageLoaded, setPageLoaded] = useState(false);
  const [blocked, setBlocked] = useState(true);

  useEffect(() => {
    const onLoad = () => setPageLoaded(true);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    const mobile = window.matchMedia("(max-width: 1023px)");
    let cleanup: (() => void) | undefined;

    function setup() {
      cleanup?.();
      if (!mobile.matches) return;
      const sections = document.querySelectorAll("#trial, #free-access, footer");
      const visible = new Set<Element>();
      let anchor = window.scrollY;
      let descending = false;
      let graceUntil = 0;
      let active = false;

      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        active = visible.size === 0;
        setBlocked(!active);
        if (!active) return;
        // Let the first reveal finish before responding to continued scrolling.
        anchor = window.scrollY;
        graceUntil = performance.now() + 650;
        descending = false;
        setReadingDown(false);
      });
      sections.forEach(section => observer.observe(section));

      function onScroll() {
        if (!active) return;
        const y = Math.max(0, window.scrollY);
        if (performance.now() < graceUntil) {
          anchor = y;
          return;
        }
        anchor = descending ? Math.max(anchor, y) : Math.min(anchor, y);
        if (descending ? anchor - y >= UP_DISTANCE : y - anchor >= DOWN_DISTANCE) {
          descending = !descending;
          setReadingDown(descending);
          anchor = y;
        }
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      cleanup = () => {
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      };
    }

    setup();
    mobile.addEventListener("change", setup);
    return () => {
      cleanup?.();
      window.removeEventListener("load", onLoad);
      mobile.removeEventListener("change", setup);
    };
  }, []);

  const hidden = blocked || readingDown || !consent;
  return (
    <div inert={hidden} className="sticky-mobile-cta" role="region" aria-label={t("ariaLabel")}>
      <LocalizedLink href={LINKS.startAccess} className="sticky-mobile-cta-inner">
        {pageLoaded || !blocked ? <Image src={miniRobot.src} width={52} height={52} unoptimized alt="" /> : null}
        <span className="sticky-mobile-cta-text">
          <span className="sm:hidden">{t("duration")} <strong className="block text-[#0068bb]">{t("free")}</strong></span>
          <span className="hidden sm:inline">{t("ariaLabel")}</span>
        </span>
        <span className="sticky-mobile-cta-btn">
          <span className="min-[360px]:hidden">{t("compact")}</span>
          <span className="hidden min-[360px]:inline">{t("cta")}</span>
          <Icon name="arrow" size={16} className="shrink-0" aria-hidden="true" />
        </span>
      </LocalizedLink>
    </div>
  );
}
