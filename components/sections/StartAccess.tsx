import tabletImage from "@/public/progo-tablet.png";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ContactForm } from "@/components/ui/ContactForm";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./ContactSection.module.css";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL, LINKS } from "@/lib/constants";

const STEP_KEYS = ["1", "2", "3"] as const;
const CHECKLIST_KEYS = ["company", "activity", "scale", "contact"] as const;

export function StartAccess() {
  const t = useTranslations("startAccess");
  const tc = useTranslations("common");

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t("emailSubject"))}&body=${encodeURIComponent(t("emailBody"))}`;

  const cta = useTranslations("cta");

  return (
    <>
      <Header />
      <main id="privacy-top" className="bg-gradient-to-b from-[#eef8ff] via-[#f7fbff] to-white px-3 pt-20 pb-14 text-[#062d52] [overflow-wrap:anywhere] sm:px-7 lg:pt-28">
        <div className="mx-auto max-w-[1216px]">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#386187] hover:underline">
            <Icon name="arrow" size={15} className="rotate-180" />{t("backHome")}
          </Link>
          <div className="mt-4 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12">
            <section className="grid min-w-0 grid-cols-[1fr_27%] items-center gap-2 lg:block lg:pt-6">
              <div>
                <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#0068bb] sm:text-xs">
                  <span className="h-0.5 w-6 shrink-0 bg-[#0078d4]" />{cta("label")}
                </p>
                <h1 className="mt-3 text-[clamp(1.48rem,6.6vw,3.55rem)] leading-[1.07] font-bold tracking-[-0.045em] lg:text-[clamp(2.6rem,4.2vw,3.55rem)]">
                  {cta("title")} <span className="block text-balance text-[#0073ce]">{cta("line")}</span>
                </h1>
              </div>
              <div className="relative isolate lg:mt-6">
                <div className="absolute inset-0 -z-10 rounded-full bg-[radial-gradient(ellipse,#cceaff,transparent_70%)]" />
                <div className="absolute inset-x-1/4 bottom-0 -z-10 h-[5%] rounded-[50%] bg-[#245f9f40] blur-md" />
                <Image src={tabletImage.src} alt="" width={1254} height={1254} priority sizes="(min-width:1024px) 390px, 27vw" className="mx-auto h-auto w-full max-w-[390px]" />
              </div>
              <ul className="col-span-2 mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[11px] font-semibold sm:text-sm lg:mt-6">
                {["ProGo Web", "ProGo Driver", "ProGo Dispatcher"].map(product => (
                  <li key={product} className="flex items-center gap-1"><Icon name="check" size={15} className="text-[#00845c]" />{product}</li>
                ))}
              </ul>
            </section>
            <section className="min-w-0 rounded-[26px] border border-[#d6e8fa] bg-white p-4 shadow-[0_16px_50px_#104e8514] sm:p-8">
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{cta("request")}</h2>
              <p className="mt-2 mb-5 text-sm leading-relaxed text-[#49627c]">{t("formNote")}</p>
              <div className={styles.form + " [&_form.glass-card]:!p-0 [&_button]:whitespace-normal [&_button]:!h-auto [&_button]:min-h-12 [&_button]:!px-3 [&_input]:min-w-0 [&_select]:min-w-0 [&_textarea]:min-h-24"}>
                <ContactForm intent="access" />
              </div>
              <a className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-[#006abb]" href={mailto}>
                <Icon name="email" size={17} />{tc("getInTouch")}
              </a>
            </section>
          </div>
          <section className="mt-10 grid gap-8 rounded-3xl border border-blue-100 bg-white p-6 text-sm leading-relaxed text-[#49627c] md:grid-cols-2 md:p-9">
            <div>
              <h2 className="mb-4 text-xl font-bold text-[#062d52]">{t("stepsTitle")}</h2>
              <ol className="space-y-4">
                {STEP_KEYS.map(key => (
                  <li key={key} className="flex gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blue-50 font-bold text-[#006abb]">{key}</span>
                    <div><strong className="text-[#062d52]">{t(`steps.${key}.title`)}</strong><p>{t(`steps.${key}.description`)}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="mb-4 text-xl font-bold text-[#062d52]">{t("checklistTitle")}</h2>
              <ul className="space-y-2">
                {CHECKLIST_KEYS.map(key => <li key={key} className="flex gap-2"><Icon name="check" size={18} className="mt-0.5 shrink-0 text-[#00845c]" />{t(`checklist.${key}`)}</li>)}
              </ul>
              <a href={mailto} className="mt-4 inline-block font-bold text-[#006abb] hover:underline">{CONTACT_EMAIL}</a>
              <p className="mt-3">{t("existingUser")} <a href={LINKS.platform} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#006abb] hover:underline">{t("openPlatform")}</a></p>
            </div>
          </section>
        </div>
      </main>
      <Footer documentPage />
    </>
  );
}
