import overloadedImage from "@/public/progo-overloaded.png";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";

const items = ["portals", "chat", "documents", "status", "excel", "payment"] as const;

export function Problem() {
  const t = useTranslations("problem");

  return (
    <section id="problem" aria-labelledby="problem-title" className="relative scroll-mt-20 bg-white px-5 py-12 text-[#062d52] sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1216px] items-center gap-8 md:grid-cols-[42%_1fr] md:gap-[6%]">
        <div className="relative mx-auto aspect-[5/6] w-full max-w-[510px] overflow-hidden rounded-[28px] shadow-[0_20px_48px_#092f561f] md:aspect-[4/5] md:min-h-[560px]">
          <Image
            src={overloadedImage.src}
            alt={t("alt")}
            fill
            sizes="(min-width: 1280px) 510px, (min-width: 768px) 40vw, (min-width: 560px) 510px, 92vw"
            className="object-cover object-[center_22%]"
          />
        </div>
        <div>
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">
            <span className="h-0.5 w-8 bg-[#0078d4]" />{t("label")}
          </p>
          <h2 id="problem-title" className="mt-5 text-[clamp(2rem,8vw,3.5rem)] leading-[1.08] font-bold tracking-[-0.045em] md:text-[clamp(2rem,4.2vw,3.75rem)]">
            {t("title")} <span className="block text-[#0073ce]">{t("line")}</span>
          </h2>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#435e78] lg:text-lg">{t("description")}</p>
          <ul className="mt-7 grid gap-3">
            {items.map(key => (
              <li key={key} className="flex items-center gap-4 font-medium leading-snug lg:text-[17px]">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#fff1f2] text-[#d63949]">
                  <Icon name={key} size={21} />
                </span>
                {t("items." + key)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
