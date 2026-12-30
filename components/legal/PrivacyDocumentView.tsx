import privacyRobot from "@/public/progo-privacy.png";
import { CookiePreferences } from "./CookiePreferences";
import { PrivacyNavigation } from "./PrivacyNavigation";
import "./privacy.css";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PRIVACY_REQUEST_MAILTO } from "@/lib/legal";
import type { PrivacyChoicesDocument, PrivacyDocument } from "@/lib/privacy/types";

type InternalHref = "/" | "/privacy" | "/privacy-choices" | { pathname: "/"; hash: string };

type Props = {
  doc: PrivacyDocument | PrivacyChoicesDocument;
  updatedLabel: string;
  primaryHref: InternalHref;
  primaryLabel: string;
  secondaryHref?: InternalHref;
  secondaryLabel?: string;
  showRequestButton?: boolean;
  requestLabel?: string;
};

export function PrivacyDocumentView({
  doc,
  updatedLabel,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  showRequestButton = true,
  requestLabel,
}: Props) {
  const t = useTranslations("common");
  const policy = "privacyChoicesLink" in doc;
  return (
    <>
      <Header />
      <main id="privacy-top" className="privacy-page pt-24 pb-16 lg:pt-28">
        <div className="mx-auto max-w-[1216px] px-4 md:px-8">
          <div className="privacy-hero">
            <div className="min-w-0">
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[.13em] text-[#0068bb]">
                <span className="h-0.5 w-8 bg-[#0078d4]" />ProGo · {doc.label}
              </p>
              <h1 className="text-balance text-[clamp(1.6rem,4.3vw,3.55rem)] font-bold leading-[1.08] tracking-[-.045em] text-[#062d52]">{doc.title}</h1>
              <p className="mt-5 text-sm text-[#49647c] sm:text-base">{updatedLabel}</p>
            </div>
            <Image src={privacyRobot.src} alt="" width={1254} height={1254} priority
              sizes="(min-width: 1024px) 310px, (min-width: 768px) 26vw, 164px" />
          </div>
          <nav className="privacy-tabs" aria-label={doc.label}>
            <Link prefetch={false} href="/privacy" aria-current={policy ? "page" : undefined}>{t("privacyPolicy")}</Link>
            <Link prefetch={false} href="/privacy-choices" aria-current={!policy ? "page" : undefined}>{t("privacyChoices")}</Link>
          </nav>
          <div className="privacy-layout">
            <PrivacyNavigation key={doc.title} title={doc.tocTitle}
              entries={doc.sections.map(({id,title}) => ({id,title}))} />

            <article className="privacy-content">


              <div className="privacy-intro space-y-3 mb-6">
                {doc.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="text-sm md:text-base leading-relaxed text-[#36536d]">
                    {paragraph}
                  </p>
                ))}
              </div>

              {showRequestButton && requestLabel && (
                <div className="mb-8 flex flex-wrap gap-3">
                  <a href={PRIVACY_REQUEST_MAILTO} className="privacy-cta-primary">
                    {requestLabel}
                  </a>
                  {"privacyChoicesLink" in doc && (
                    <Link prefetch={false} href="/privacy-choices" className="privacy-cta-secondary">
                      {doc.privacyChoicesLink}
                    </Link>
                  )}
                  {"privacyPolicyLink" in doc && (
                    <Link prefetch={false} href="/privacy" className="privacy-cta-secondary">
                      {doc.privacyPolicyLink}
                    </Link>
                  )}
                </div>
              )}

              <div className="space-y-6">
                {doc.sections.map((section) => (
                  <section key={section.id} id={section.id} className="privacy-card scroll-mt-28">
                    <h2 className="text-xl font-semibold text-[#062d52] mb-3">{section.title}</h2>
                    <div className="space-y-3 text-base leading-7 text-[#36536d]">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                      ))}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="privacy-bullets">
                          {section.bullets.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                    {!policy && section.id === "website-choices" && <CookiePreferences />}
                  </section>
                ))}
              </div>

              <div className="mt-12 flex flex-wrap gap-3">
                <Link prefetch={false} href={primaryHref} className="privacy-cta-primary">
                  {primaryLabel}
                </Link>
                {secondaryHref && secondaryLabel && (
                  <Link prefetch={false} href={secondaryHref} className="privacy-cta-secondary">
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            </article>
          </div>
        </div>
      </main>
      <Footer documentPage />
    </>
  );
}
