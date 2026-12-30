import logoImage from "@/public/header-progo.jpg";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { LINKS } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";

const icons = ["fleet", "plan", "excel", "status", "docs", "photo", "chat", "map", "gps"] as const;

export function Comparison() {
  const t = useTranslations("comparison");
  const intro = useTranslations("intro");

  return (
    <section id="comparison" aria-labelledby="comparison-title" className="relative scroll-mt-20 bg-white px-4 py-12 text-[#062d52] sm:px-8 lg:py-16">
      <div className="mx-auto max-w-[1216px] text-center">
        <p className="text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase">{t("label")}</p>
        <h2 id="comparison-title" className="mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-[-0.045em]">
          {t("title")} <span className="inline-block text-[#0073ce]">{t("line")}</span>
        </h2>
        <p className="mx-auto mt-4 text-base text-balance text-[#435e78] lg:text-lg">{t("description")}</p>
        <div className="mt-10 md:rounded-3xl md:shadow-[0_12px_42px_#104e8514]">
          <table aria-labelledby="comparison-title" className="w-full table-fixed border-separate border-spacing-0 text-left text-sm lg:text-base">
            <thead className="max-md:sr-only">
              <tr>
                <th scope="col" className="w-[28%] rounded-tl-3xl border-t border-l border-slate-200 px-5 lg:px-8">{t("process")}</th>
                <th scope="col" className="w-[33%] border-t border-slate-200 bg-slate-50 px-5 lg:px-8">{t("traditional")}</th>
                <th scope="col" className="relative bg-[#006ac5] px-5 py-3 text-white lg:px-8">
                  <div className="absolute inset-x-0 -top-3 h-3 rounded-t-3xl bg-[#006ac5]" />
                  <div className="flex items-center gap-3 text-lg">
                    <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-white">
                      <Image src={logoImage.src} alt="" width={1024} height={1024} unoptimized className="absolute -top-[109%] -left-[34%] w-[340%] max-w-none" />
                    </span>
                    {t("progo")}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="max-md:grid max-md:gap-4">
              {icons.map((icon,i) => (
                <tr key={icon} className="group max-md:grid max-md:overflow-hidden max-md:rounded-2xl max-md:border max-md:border-slate-200">
                  <th scope="row" className="px-5 py-3 font-semibold transition-colors group-hover:bg-blue-50 md:border-t md:border-l md:border-slate-200 md:group-last:rounded-bl-3xl md:group-last:border-b lg:px-8">
                    <span className="flex items-center gap-3">
                      {icon === "photo" || icon === "gps" ? (
                        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0073ce" strokeWidth="1.6" strokeLinejoin="round" className="shrink-0">
                          {icon === "photo" ? (
                            <><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 6"/></>
                          ) : (
                            <><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></>
                          )}
                        </svg>
                      ) : <Icon name={icon} size={22} className="shrink-0 text-[#0073ce]" />}
                      {t("rows." + i + ".name")}
                    </span>
                  </th>
                  <td className="border-t border-slate-200 bg-slate-50 px-5 py-3 text-[#51667c] transition-colors group-hover:bg-blue-50 md:group-last:border-b lg:px-8">
                    <span className="mb-1 block text-xs font-semibold md:hidden">{t("traditional")}</span>
                    {t("rows." + i + ".usual")}
                  </td>
                  <td className="relative border-t border-white/20 bg-[#006ac5] px-5 py-3 font-medium text-white transition-colors group-hover:bg-[#005bab] lg:px-8">
                    <span className="mb-1 block text-xs font-semibold md:hidden">{t("progo")}</span>
                    <span className="flex items-center gap-3">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/15"><Icon name="check" size={16}/></span>
                      {t("rows." + i + ".solution")}
                    </span>
                    {i === icons.length - 1 && <span className="absolute inset-x-0 -bottom-4 hidden h-4 rounded-b-3xl bg-inherit md:block" />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <LocalizedLink href={LINKS.startAccess} className="mt-12 inline-flex items-center gap-4 rounded-xl bg-[#006ecb] px-6 py-4 font-semibold text-white shadow-lg shadow-blue-100 hover:bg-[#005bab]">
          {intro("cta")} <Icon name="arrow" size={18} />
        </LocalizedLink>
      </div>
    </section>
  );
}
