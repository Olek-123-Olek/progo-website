import welcomeImage from "@/public/progo-welcome.png";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { LocalizedLink } from "@/components/ui/LocalizedLink";
import { Icon } from "@/components/ui/Icon";
import { LINKS } from "@/lib/constants";

export function FinalCta() {
  const t = useTranslations("cta");
  const account = useTranslations("startAccess");
  const header = useTranslations("header");

  return (
    <section id="free-access" aria-labelledby="access-title" className="relative scroll-mt-20 bg-white px-4 pb-14 pt-4 text-[#062d52] sm:px-8 lg:pb-20">
      <div className="relative isolate mx-auto grid max-w-[1216px] overflow-hidden rounded-[32px] border border-blue-100 bg-gradient-to-br from-[#f6fbff] to-[#e0f2ff] shadow-[0_16px_48px_#104e8510] md:grid-cols-[54%_46%]">
        <div className="relative z-10 px-5 pt-9 text-center sm:px-9 md:py-10 md:pr-0 md:text-left xl:py-14 xl:pl-14">
          <p className="flex items-center justify-center gap-3 text-xs font-bold tracking-[0.13em] text-[#0068bb] uppercase md:justify-start">
            <span className="h-0.5 w-8 bg-[#0078d4]" />{t("label")}
          </p>
          <h2 id="access-title" className="mt-5 text-[clamp(1.9rem,4vw,3.5rem)] leading-[1.07] font-bold tracking-[-0.045em]">
            {t("title")} <span className="block text-balance text-[#0073ce]">{t("line")}</span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-pretty leading-relaxed text-[#435e78] lg:text-lg">{t("description")}</p>
          <ul className="my-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm font-semibold md:justify-start">
            {["ProGo Web", "ProGo Driver", "ProGo Dispatcher"].map(product => (
              <li key={product} className="flex items-center gap-1">
                <Icon name="check" size={18} className="text-[#00845c]" />{product}
              </li>
            ))}
          </ul>
          <LocalizedLink href={LINKS.startAccess} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-[#006ecb] px-5 py-3 text-center font-semibold text-white shadow-[0_8px_22px_#0078d430] hover:bg-[#005bab]">
            {t("request")} <Icon name="arrow" size={19} className="shrink-0" />
          </LocalizedLink>
          <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-[#49647c] max-md:mx-auto">{t("note")}</p>
          <p className="mt-5 text-sm">{account("existingUser")}{" "}
            <a href={LINKS.platform} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#0063b3] hover:underline">{header("login")} →</a>
          </p>
        </div>
        <div className="relative aspect-square md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[51%]">
          <Image src={welcomeImage.src} alt="" fill sizes="(min-width: 1280px) 620px, (min-width: 768px) 51vw, 100vw"
            className="object-cover object-[58%_center] [mask-image:linear-gradient(transparent,black_12%)] md:[mask-image:linear-gradient(to_right,transparent,black_27%)] md:max-lg:object-contain md:max-lg:[mask-image:radial-gradient(ellipse_closest-side,black_80%,transparent_135%)]" />
        </div>
      </div>
    </section>
  );
}
