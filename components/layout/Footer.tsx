import logoImage from "@/public/header-progo.jpg";
import farewellRobot from "@/public/progo-farewell.png";
import { products } from "@/lib/progo-products";
import { FooterToggle } from "./FooterToggle";
import Image from "next/image";
import styles from "./Footer.module.css";
import { useLocale, useTranslations } from "next-intl";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL, COPYRIGHT_YEAR, LINKS } from "@/lib/constants";

export function Footer({ documentPage = false }: { documentPage?: boolean }) {
  const t = useTranslations();
  const locale = useLocale();
  const home = documentPage ? "/" + locale : "";
  const backLabel = new Map([
    ["uk", "Повернутися нагору"], ["pl", "Wróć na górę"], ["en", "Back to top"],
    ["fr", "Haut de page"], ["de", "Nach oben"], ["it", "Torna su"],
  ]).get(locale);
  const heading = "hidden sm:block mb-5 text-base font-bold text-white";
  const navigation = [
    ["#progo-principles", t("nav.whyProgo")],
    ["#problem", t("nav.logistics")],
    ["#why-progo", t("nav.ourSolution")],
    ["#comparison", t("comparison.label")],
    ["#how-it-works", t("nav.howItWorks")],
    ["#features", t("header.features")],
    ["#pricing", t("header.pricing")],
    ["#faq", t("nav.faq")],
  ];

  return (
    <footer className={styles.footer + " relative bg-gradient-to-br from-[#073962] via-[#062d52] to-[#041f3b] px-5 text-sm text-[#c2d5e8] sm:px-8 [&_a:hover]:text-white [&_a:focus-visible]:outline-sky-300"}>
      <div className="relative mx-auto max-w-[1216px]">
        <svg data-motion-group="" aria-hidden="true" viewBox="0 0 1000 80" className={styles.routes}>
          <path id="footer-path" d="M5 70 Q140 8 283 50 T575 43 T850 46 L993 16 M283 50 Q440 4 575 43" />
          <use href="#footer-path" />
          {[[283,50],[575,43],[850,46]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" />)}
        </svg>
        <div className="grid gap-y-0 sm:gap-y-10 gap-x-6 pt-7 pb-12 sm:pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr] lg:py-16">
          <div className="max-sm:mb-6">
            <a href={home || "#trial"} className="relative block aspect-[800/260] w-40 overflow-hidden">
              <Image src={logoImage.src} alt="ProGo" width={1024} height={1024} unoptimized
                className="absolute top-[-134.6%] left-[-15.5%] w-[128%] max-w-none mix-blend-screen"
                style={{filter:"invert(1) hue-rotate(180deg) contrast(1.25) saturate(1.6)",clipPath:"polygon(12% 34%, 39% 34%, 39% 60%, 12% 60%)"}} />
              <Image src={logoImage.src} alt="" width={1024} height={1024} unoptimized
                className="absolute top-[-134.6%] left-[-15.5%] w-[128%] max-w-none mix-blend-screen"
                style={{filter:"grayscale(1) invert(1) contrast(1.6)",clipPath:"inset(34% 9% 48% 39%)"}} />
            </a>
            <p className="mt-3 sm:mt-5 text-xl font-semibold leading-snug tracking-tight text-white">
              {t("intro.title")} <span className="block text-[#75caff]">{t("intro.line")}</span>
            </p>
            <a href={LINKS.platform} target="_blank" rel="noopener noreferrer" className="mt-4 sm:mt-6 inline-flex items-center gap-4 rounded-xl bg-[#0072cc] px-6 py-3 font-semibold text-white hover:bg-[#0064b7]">
              {t("header.login")} <Icon name="arrow" size={17} />
            </a>
          </div>
          <nav aria-label={t("footer.platform")}>
            <h3 className={heading}>{t("footer.platform")}</h3>
            <FooterToggle panel="footer-platform" label={t("footer.platform")} />
            <ul id="footer-platform" className="space-y-3">
              {navigation.map(([href,label]) => <li key={href}><a href={home + href}>{label}</a></li>)}
            </ul>
          </nav>
          <div>
            <h3 className={heading}><a href={home + "#solution"}>{t("nav.ecosystem")}</a></h3>
            <FooterToggle panel="footer-products" label={t("nav.ecosystem")} />
            <ul id="footer-products" className="space-y-3">
              <li className="sm:hidden"><a href={home + "#solution"}>{t("nav.ecosystem")}</a></li>
              {products.map(({id, name}) => (
                <li key={id}><a href={`${home}#progo-${id}`}>{name}</a></li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <h3 className={heading}>{t("header.contact")}</h3>
            <FooterToggle panel="footer-contacts" label={t("header.contact")} />
            <div id="footer-contacts" className="flex flex-col items-start gap-4">
              <a className="flex items-center gap-3" href={LINKS.email}><Icon name="email" size={17}/>{CONTACT_EMAIL}</a>
              <a className="flex items-center gap-3" href={home + LINKS.contact}><Icon name="arrow" size={17}/>{t("common.contactUs")}</a>
              <a className="flex items-center gap-3" href={LINKS.facebook} target="_blank" rel="noopener noreferrer">
                <Icon name="facebook" size={17}/>{t("common.facebookCommunity")}
              </a>
            </div>
            <div className="mt-auto -mb-12 flex justify-center overflow-hidden pt-5 sm:justify-end lg:-mb-16" aria-hidden="true">
              <div data-motion-group="" className={styles.robot}>
                { [styles.body, styles.hand].map(layer => (
                  <Image key={layer} className={layer} src={farewellRobot.src} alt=""
                    width={1254} height={1254} sizes="(min-width: 1280px) 168px, 144px" />
                ))}
                <span className={styles.eyes} />
              </div>
            </div>
          </div>
        </div>
        <div className="relative flex flex-wrap items-center gap-x-7 gap-y-0 sm:gap-y-3 border-t border-white/15 py-3 sm:py-6 pr-14 text-[13px]">
          <p className="w-full max-sm:order-last max-sm:py-2 max-sm:pl-10 sm:mr-auto sm:w-auto">{t("footer.copyright", {year: COPYRIGHT_YEAR})}</p>
          <LocalizedLink href="/privacy">{t("common.privacyPolicy")}</LocalizedLink>
          <LocalizedLink href="/privacy-choices">{t("common.privacyChoices")}</LocalizedLink>
          <a href={documentPage ? "#privacy-top" : "#trial"} aria-label={backLabel} title={backLabel} className={styles.top}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20V4m-7 7 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
