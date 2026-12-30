import { PanoramaImage, PrinciplesMotion } from "./PrinciplesMotion";

import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";

export function PartnerPrinciples() {
  const t = useTranslations("partnerPrinciples");
  return (
    <section id="progo-principles" aria-labelledby="principles-title" className="scroll-mt-20 bg-gradient-to-b from-white to-[#eff7ff] px-5 py-12 text-[#062d52] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1216px]">
        <div className="mx-auto max-w-4xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">
            <span className="h-0.5 w-7 bg-[#0078d4]" />{t("label")}<span className="h-0.5 w-7 bg-[#0078d4]" />
          </p>
          <h2 id="principles-title" className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.045em] text-balance">
            {t("title")} <span className="text-[#0073ce]">{t("accent")}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[66ch] text-base leading-relaxed text-balance text-[#435e78] lg:text-lg">{t("intro")}</p>
        </div>
        <PrinciplesMotion>
          <div className="mt-8 grid gap-3 md:grid-cols-2 md:gap-0 md:overflow-hidden md:rounded-[30px] md:shadow-[0_14px_38px_#104e851a]">
            {(["verified","open"] as const).map((side,i) => (
              <figure data-motion-group={i === 0 ? "" : undefined} key={side} className="relative aspect-[5/4] overflow-hidden rounded-[22px] md:rounded-none">
                <PanoramaImage verified={side === "verified"} alt={t(side+"Alt")} />
                <figcaption className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[#041e3ba6] to-transparent px-2 pt-10 pb-3 md:pb-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-center text-xs font-bold shadow-sm sm:text-sm">
                    <span className={i ? "size-2 shrink-0 rounded-full bg-slate-400" : "size-2 shrink-0 rounded-full bg-emerald-500"} />{t(side)}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {(["checks","respect","tools"] as const).map((key,i) => (
              <article key={key} className="rounded-[22px] border border-[#d6e8fa] bg-white p-5 shadow-[0_6px_20px_#104e8508] lg:p-6">
                <div className="flex items-center gap-3 md:max-lg:flex-col md:max-lg:items-start">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf5ff] text-[#0071c8]">
                    {i === 0 ? <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d="M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5Z M8 12l3 3 5-6"/></svg> : <Icon name={i === 1 ? "collab" : "monitor"} />}
                  </span>
                  <h3 className="text-lg leading-tight font-bold tracking-tight text-balance md:max-lg:text-[17px]">{t(key)}</h3>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-[#435e78]">{t(key+"Body")}</p>
              </article>
            ))}
          </div>
        </PrinciplesMotion>
      </div>
    </section>
  );
}
