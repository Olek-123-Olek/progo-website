"use client";

import privacyRobot from "@/public/progo-privacy.png";
import Image from "next/image";
import { useConsent, saveConsent, checkConsent } from "./consent";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function ConsentAndAnalytics() {
  const t = useTranslations("cookie");
  const consent = useConsent();
  const showBanner = consent === null;
  const analyticsEnabled = consent === "analytics";

  return (
    <>
      {analyticsEnabled && (
        <>
          <Analytics beforeSend={checkConsent} />
          <SpeedInsights beforeSend={checkConsent} />
        </>
      )}

      <div className="cookie-banner" inert={!showBanner} role="dialog" aria-label={t("title")}>
        <div className="cookie-banner-inner">
          <Image className="cookie-banner-robot" src={privacyRobot.src} alt="" width={112} height={112} />
          <strong className="cookie-banner-title">{t("title")}</strong>
          <p className="cookie-banner-text">
            {t("message")}{" "}
            <Link prefetch={false} href="/privacy" className="cookie-banner-link">
              {t("privacy")}
            </Link>
          </p>
          <div className="cookie-banner-actions">
            <button
              type="button"
              className="cookie-banner-btn cookie-banner-btn-secondary"
              onClick={() => saveConsent("essential")}
            >
              {t("essential")}
            </button>
            <button
              type="button"
              className="cookie-banner-btn cookie-banner-btn-primary"
              onClick={() => saveConsent("analytics")}
            >
              {t("accept")}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
