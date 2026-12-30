import { useTranslations } from "next-intl";
import { Icon } from "@/components/ui/Icon";

const features = ["fleet", "plan", "docs", "chat", "map"] as const;

export function TrustStrip() {
  const t = useTranslations("trust");

  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 bg-gradient-to-r from-white to-[#edf7ff] px-4 pt-5 pb-12 sm:px-8 lg:pb-16 xl:px-14"
    >
      <ul className="mx-auto grid max-w-[1328px] grid-cols-2 items-stretch gap-y-7 rounded-3xl border border-[#dcebf8] bg-white py-7 text-center shadow-[0_12px_42px_#104e8510] md:grid-cols-5 md:py-8">
        {features.map(key => (
          <li
            key={key}
            className="flex flex-col items-center border-[#dce8f3] px-2 even:border-l max-md:last:col-span-2 md:not-first:border-l lg:px-3"
          >
            <Icon name={key} size={40} className="text-[#0073ce]" />
            <h2 className="mt-3 text-base leading-tight font-semibold tracking-tight text-[#062d52] lg:text-[19px]">
              {t(key + ".title")}
            </h2>
            <p className="mt-1.5 text-sm leading-5 text-balance text-[#506982] xl:text-[15px]">
              {t(key + ".description")}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
