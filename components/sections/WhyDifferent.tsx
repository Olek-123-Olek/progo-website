import officeImage from "@/public/progo-office.png";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";

export function WhyDifferent() {
  const t = useTranslations("whyProgo");
  const items: string[] = t.raw("items");

  return (
    <section id="why-progo" aria-labelledby="why-progo-title" className="relative scroll-mt-20 bg-[#f4f9ff] px-5 py-12 text-[#062d52] sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1216px] items-center gap-8 md:grid-cols-[1fr_42%] md:gap-[6%]">
        <div>
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">
            <span className="h-0.5 w-8 bg-[#0078d4]" />{t("label")}
          </p>
          <h2 id="why-progo-title" className="mt-5 text-[clamp(2rem,8vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.045em] md:text-[clamp(2rem,4.2vw,3.75rem)]">
            {t("title")} <span className="block text-[#0073ce]">{t("line")}</span>
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#435e78] lg:text-lg">{t("description")}</p>
          <ul className="mt-7 grid gap-3">
            {items.map(item => (
              <li key={item} className="flex items-center gap-4 font-medium leading-snug lg:text-[17px]">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#dcf6ec] text-[#00845c]">
                  <Icon name="check" size={22} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[510px] overflow-hidden rounded-[28px] shadow-[0_20px_48px_#092f561f] md:min-h-[560px]">
          <Image
            src={officeImage.src}
            alt={t("alt")}
            fill
            sizes="(min-width: 1280px) 510px, (min-width: 768px) 40vw, (min-width: 560px) 510px, 92vw"
            className="object-cover object-[center_18%]"
          />
        </div>
      </div>
    </section>
  );
}
