"use client";

import pricingImage from "@/public/pricing-daylight.png";
import Image from "next/image";
import styles from "./Pricing.module.css";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui/Icon";
import { LINKS, PRICING_TIERS } from "@/lib/constants";

const sliderMax = PRICING_TIERS[PRICING_TIERS.length - 1].min;

export function Pricing() {
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("12");
  const t = useTranslations("pricing");
  const intro = useTranslations("intro");
  const count = Number(input);
  const valid = /^\d+$/.test(input) && Number.isSafeInteger(count) && count > 0;
  const position = valid ? Math.min(count, sliderMax) : 1;
  const next = PRICING_TIERS.findIndex(plan => plan.min > position);
  const tier = PRICING_TIERS[next < 0 ? PRICING_TIERS.length - 1 : next - 1];
  const range = next < 0 ? tier.min + "+" : tier.min + "–" + (PRICING_TIERS[next].min - 1);
  const corporate = tier.name === "CORPORATE";
  const progress = (position - 1) / (sliderMax - 1) * 100;
  const control = "grid size-12 shrink-0 cursor-pointer place-items-center rounded-2xl bg-white shadow-sm text-3xl text-[#006ecb] hover:bg-blue-100 disabled:cursor-default disabled:opacity-40";

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative scroll-mt-20 bg-white px-4 py-12 text-[#062d52] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1080px] text-center">
        <p className="text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">{t("label")}</p>
        <h2 id="pricing-title" className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.045em]">
          {t("title")} <span className="inline-block text-[#0073ce]">{t("line")}</span>
        </h2>
        <p className="mt-4 text-balance text-[#435e78] lg:text-lg">{t("description")}</p>
        <div className="mt-10 grid items-stretch rounded-[32px] border border-blue-100 bg-gradient-to-br from-[#f3faff] via-[#e5f4ff] to-[#d6efff] p-2 shadow-[0_16px_48px_#104e8514] md:grid-cols-[60%_40%] md:p-3">
          <div className="grid min-w-0 gap-4 pb-5 sm:grid-cols-[minmax(0,1fr)_47%] md:pr-3 md:pb-0">
            <div className="relative aspect-[1.03] overflow-hidden rounded-3xl sm:order-last sm:aspect-auto sm:min-h-[350px] sm:-mx-3">
              <Image src={pricingImage.src} alt="" fill sizes="(max-width: 640px) 96vw, 350px"
                className={styles.fleetPhoto} />
            </div>
            <div className="min-w-0 self-center px-3 py-4 lg:px-5">
              <label htmlFor="fleet-size" className="text-xl font-semibold">{t("count")}</label>
              <div className="my-4 flex items-center justify-center gap-1 lg:gap-3">
                <button type="button" className={control} disabled={!valid || count <= 1} aria-label={t("less")} onClick={() => setInput(String(count - 1))}>−</button>
                <input id="fleet-size" inputMode="numeric" value={input} aria-invalid={!valid}
                  onFocus={e => e.currentTarget.select()}
                  onChange={e => setInput(e.target.value)}
                  className="w-28 min-w-0 rounded-xl bg-transparent text-center text-4xl font-bold tracking-tight sm:text-4xl lg:text-5xl tabular-nums focus:outline-[#0073ce]" />
                <button type="button" className={control} aria-label={t("more")} onClick={() => setInput(String(valid ? count + 1 : 1))}>+</button>
              </div>
              <input type="range" min={1} max={sliderMax} value={position} aria-label={t("count")}
                aria-valuetext={position === sliderMax ? sliderMax + "+" : String(position)}
                onChange={e => setInput(e.target.value)}
                style={{ background: `linear-gradient(to right,#0073ce ${progress}%,#d4e6f8 ${progress}%)` }}
                className="my-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#006ecb] [&::-webkit-slider-thumb]:size-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[#0073ce] [&::-webkit-slider-thumb]:shadow-md" />
              <div className="flex justify-between text-sm font-medium text-[#526c83]" aria-hidden="true">
                {[1,50,100,150,"201+"].map(mark => <span key={mark}>{mark}</span>)}
              </div>
              <p className="mt-4 border-t border-blue-100 pt-3 text-sm leading-relaxed text-balance text-[#435e78]">{t("slot")}</p>
            </div>
          </div>
          <div aria-live="polite" aria-atomic="true" className="flex min-h-[370px] flex-col justify-center rounded-3xl bg-white shadow-[0_8px_28px_#105f9d10] px-5 py-8 text-left text-[#062d52] lg:px-10">
            {valid ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-medium">{t("plan")}</span>
                  <strong className="rounded-full border border-blue-100 bg-[#eaf5ff] text-[#0068bb] px-4 py-1.5 text-sm tracking-wider">{tier.name}</strong>
                </div>
                <div key={tier.name} className={`my-5 min-h-19 text-[#006ecb] tabular-nums ${styles.price}`}>
                  {tier.price === null ? <p className="text-3xl font-bold">{t("quote")}</p> : (
                    <>
                      <p className="text-4xl font-bold tracking-tight sm:text-5xl">{corporate && <span className="text-xl">{t("from")} </span>}{tier.price.toLocaleString("fr-FR")} €</p>
                      <p className="mt-2 text-sm text-[#49647c]">{t("period")}</p>
                    </>
                  )}
                </div>
                <dl className="mb-6 space-y-3 border-t border-blue-100 pt-5">
                  <div className="flex justify-between gap-3"><dt>{t("vehicles")}</dt><dd className="font-bold">{range}</dd></div>
                  <div className="flex flex-wrap justify-between gap-2"><dt>{t("staff")}</dt><dd className="font-bold">{corporate && t("upTo") + " "}{tier.staff ?? t("custom")}</dd></div>
                </dl>
                <Link href={tier.price === null ? "/#contact" : LINKS.startAccess} className="flex items-center justify-center gap-3 rounded-xl bg-[#006ecb] px-3 py-4 text-center font-semibold text-white shadow-[0_5px_16px_#0078d42b] hover:bg-[#005bab]">
                  {tier.price === null ? t("contact") : intro("cta")} <Icon name="arrow" size={18} />
                </Link>
              </>
            ) : <p className="text-center font-semibold">{t("error")}</p>}
          </div>
        </div>
        <button type="button" aria-expanded={expanded} aria-controls="all-plans"
          onClick={() => setExpanded(!expanded)}
          className="mt-8 inline-flex cursor-pointer items-center gap-3 rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-[#0065bc] transition-colors hover:bg-blue-50">
          {expanded ? t("hideAll") : t("showAll")}
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={expanded ? "rotate-180" : ""}>
            <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
        <div id="all-plans" hidden={!expanded} className="mt-6 overflow-hidden rounded-3xl border border-[#dbe8f6] text-left shadow-[0_12px_42px_#104e8510]">
          <table className="w-full border-collapse text-sm md:text-base">
            <thead className="bg-[#f1f7ff] max-md:sr-only">
              <tr>
                <th scope="col" className="px-6 py-4">{t("tierName")}</th>
                <th scope="col" className="px-4 py-4 text-center">{t("vehicles")}</th>
                <th scope="col" className="px-4 py-4 text-center">{t("staff")}</th>
                <th scope="col" className="bg-[#006ac5] px-6 py-4 text-right text-white">
                  {t("cost")} <span className="block text-xs font-normal">{t("period")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {PRICING_TIERS.map((plan, index) => {
                const following = PRICING_TIERS[index + 1];
                const selected = valid && plan === tier;
                const isCorporate = plan.name === "CORPORATE";
                return (
                  <tr key={plan.name} aria-current={selected || undefined}
                    className={`border-t border-[#dbe8f6] max-md:grid max-md:gap-2 max-md:p-5 ${selected ? "bg-[#e6f3ff] shadow-[inset_4px_0_#0073ce]" : "hover:bg-[#f7fbff]"}`}>
                    <th scope="row" className="text-left md:px-6 md:py-4">
                      <span className="flex items-center gap-2">
                        {plan.name}
                        {selected && <span className="rounded-full bg-[#006ac5] px-2.5 py-1 text-[11px] font-medium text-white">{t("plan")}</span>}
                      </span>
                    </th>
                    <td className="max-md:flex max-md:justify-between md:px-4 md:text-center">
                      <span className="text-slate-600 md:hidden">{t("vehicles")}</span>
                      {following ? plan.min + "–" + (following.min - 1) : plan.min + "+"}
                    </td>
                    <td className="max-md:flex max-md:flex-wrap max-md:justify-between max-md:gap-1 md:px-4 md:text-center">
                      <span className="text-slate-600 md:hidden">{t("staff")}</span>
                      {isCorporate && t("upTo") + " "}{plan.staff ?? t("custom")}
                    </td>
                    <td className="text-right font-bold text-[#005bab] max-md:flex max-md:flex-wrap max-md:justify-between max-md:gap-2 md:bg-blue-500/5 md:px-6 md:text-lg">
                      <span className="font-normal text-slate-600 md:hidden">{t("cost")} {t("period")}</span>
                      <span>{plan.price === null ? t("quote") : (isCorporate ? t("from") + " " : "") + plan.price.toLocaleString("fr-FR") + " €"}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
