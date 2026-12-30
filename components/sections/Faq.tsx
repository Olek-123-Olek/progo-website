import consultantImage from "@/public/progo-consultant.png";
import { useTranslations } from "next-intl";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import Image from "next/image";

const FAQ_KEYS = [
  "whatIsProgo",
  "whoFor",
  "freeTrial",
  "afterTrial",
  "difference",
  "driverApp",
  "pricingModel",
  "dataPrivacy",
  "howToStart",
] as const;

export function Faq() {
  const t = useTranslations("faq");

  const header = useTranslations("header");
  const items = FAQ_KEYS.map((key) => ({
    id: `faq-${key}`,
    question: t(`items.${key}.q`),
    answer: t(`items.${key}.a`),
  }));

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative scroll-mt-20 bg-gradient-to-b from-white to-[#eff8ff] px-4 py-12 text-[#062d52] sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1216px] items-start gap-8 lg:grid-cols-[36%_1fr] lg:gap-16">
        <div className="text-center lg:pt-4 lg:text-left">
          <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.13em] text-[#0068bb] lg:justify-start">
            <span className="h-0.5 w-8 bg-[#0078d4]" />{t("label")}
          </p>
          <h2 id="faq-title" className="mt-4 text-balance text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight tracking-[-0.045em]">{t("title")}</h2>
          <p className="mt-4 text-pretty leading-relaxed text-[#435e78] lg:text-lg">{t("description")}</p>
          <div className="mx-auto mt-6 flex max-w-sm items-center justify-around lg:ml-0 lg:flex-col lg:overflow-hidden lg:rounded-[28px] lg:bg-gradient-to-b lg:from-transparent lg:to-[#d8eeff]">
            <Image src={consultantImage.src} width={1254} height={1254} alt="" sizes="(min-width:1024px) 310px, 112px" className="w-28 lg:-mb-5 lg:w-[82%]" />
            <div className="relative flex justify-center lg:w-full lg:bg-white/95 lg:py-4">
              <a href="#contact" className="flex items-center gap-4 rounded-xl bg-[#0071c8] px-6 py-3 font-semibold text-white shadow-md transition-colors hover:bg-[#005ba6]">{header("contact")} <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
