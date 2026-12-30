import loadingImage from "@/public/progo-loading.png";
import styles from "./HowItWorks.module.css";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { HOW_IT_WORKS_STEPS } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";

export function HowItWorks() {
  const t = useTranslations("howItWorks");

  return (
    <div id="how-it-works" role="region" aria-labelledby="process-title" className="relative scroll-mt-20 bg-white px-5 py-12 text-[#062d52] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1216px]">
        <p className="text-center text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">{t("label")}</p>
        <h2 id="process-title" className="mt-4 text-center text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.045em]">
          {t("title")} <span className="inline-block text-[#0073ce]">{t("line")}</span>
        </h2>
        <div className="mt-10 grid items-center gap-9 md:grid-cols-[42%_1fr] md:gap-[6%]">
          <div className="relative mx-auto aspect-[5/6] w-full max-w-[510px] overflow-hidden rounded-[28px] bg-[#edf6ff] shadow-[0_20px_48px_#092f561f]">
            <Image src={loadingImage.src} alt={t("alt")} fill
              sizes="(min-width: 1280px) 510px, (min-width: 768px) 40vw, (min-width: 560px) 510px, 92vw"
              className="object-cover object-[center_45%]" />
          </div>
          <ol data-motion-group="" className={styles.steps}>
            {HOW_IT_WORKS_STEPS.map(step => (
              <li key={step} className="relative flex gap-4 pb-8 last:pb-0 lg:gap-6 lg:pb-10">
                {step !== HOW_IT_WORKS_STEPS.length && (
                  <span aria-hidden="true" className={styles.line + " absolute top-11 bottom-0 left-[21px] w-0.5 bg-[#c4e3fc] lg:top-14 lg:left-[27px]"} />
                )}
                <span aria-hidden="true" className={styles.number + " grid size-11 shrink-0 place-items-center rounded-full bg-[#006ecb] text-lg font-bold text-white lg:size-14 lg:text-xl"}>
                  0{step}
                </span>
                <div>
                  <h3 className="text-lg leading-tight font-semibold tracking-tight lg:text-[22px]">{t("steps." + step + ".title")}</h3>
                  <p className="mt-2 max-w-[48ch] leading-relaxed text-[#435e78] lg:text-[17px]">{t("steps." + step + ".description")}</p>
                </div>
                <span aria-hidden="true" className="mt-0.5 hidden size-6 shrink-0 place-items-center rounded-full bg-[#dcf6ec] text-[#00845c] sm:ml-auto sm:grid">
                  <Icon name="check" size={16} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
