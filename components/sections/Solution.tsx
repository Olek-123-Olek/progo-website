import Image from "next/image";
import { useTranslations } from "next-intl";

import { products } from "@/lib/progo-products";
import styles from "./Solution.module.css";

export function Solution() {
  const t = useTranslations("solution");

  return (
    <section id="solution" aria-labelledby="solution-title" className="relative scroll-mt-28 bg-[#f4f9ff] px-4 py-12 text-[#062d52] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1216px]">
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">{t("label")}</p>
          <h2 id="solution-title" className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.045em]">
            {t("title")} <span className="inline-block text-[#0073ce]">{t("line")}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-balance font-semibold leading-relaxed text-[#435e78] lg:text-lg">{t("description")}</p>
        </div>
        <div className="mt-10 grid items-start gap-6 md:grid-cols-3 md:gap-4 lg:gap-6">
          {products.map(({ id, name, image, crop }) => (
            <article key={id} id={`progo-${id}`} tabIndex={-1} className={styles.card + " mx-auto w-full max-w-[460px] overflow-hidden rounded-3xl border border-[#dce9f5] bg-white shadow-[0_12px_36px_#104e8510] motion-safe:transition-transform motion-safe:hover:-translate-y-1"}>
              <div className="relative aspect-[5/3] bg-[#e6f3ff]">
                <Image src={image} alt="" fill sizes="(min-width: 1280px) 390px, (min-width: 768px) 31vw, (min-width: 500px) 460px, 94vw" className={`object-cover ${crop}`} />
              </div>
              <div className="p-5 lg:p-7">
                <h3 className="text-xl font-bold tracking-tight lg:text-[26px]">{name}</h3>
                <p className="mt-2 leading-6 text-[#435e78] md:min-h-18 lg:min-h-12">{t(id)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
