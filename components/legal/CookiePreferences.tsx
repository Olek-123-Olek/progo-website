"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { saveConsent, useConsent, type Consent } from "@/components/analytics/consent";

export function CookiePreferences() {
  const consent = useConsent();
  const t = useTranslations("cookie");
  const [draft, setDraft] = useState<{ base: Consent | null; value: boolean }>();
  const [result, setResult] = useState<Consent | "error">();
  const enabled = draft && draft.base === consent ? draft.value : consent === "analytics";

  function save() {
    const value = enabled ? "analytics" : "essential";
    if (!saveConsent(value)) return setResult("error");
    setDraft(undefined);
    setResult(value);
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#d6e8fa] bg-[#f5faff] p-4 sm:p-6">
      <h3 className="text-lg font-bold text-[#062d52]">{t("title")}</h3>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <strong className="text-[#12395c]">{t("required")}</strong>
        <span className="rounded-full bg-[#e2f1ff] px-3 py-1 text-xs font-semibold text-[#005caa]">{t("always")}</span>
      </div>
      <p className="mt-1 text-sm leading-6">{t("requiredInfo")}</p>
      <div className="mt-4 border-t border-[#d6e8fa] pt-3">
        <button type="button" role="switch" aria-checked={enabled} aria-describedby="analytics-info"
          disabled={consent === undefined}
          onClick={() => {
            setDraft({base: consent ?? null, value: !enabled});
            setResult(undefined);
          }}
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg text-left font-bold text-[#12395c] focus-visible:outline-2 focus-visible:outline-blue-600">
          {t("optional")}
          <span aria-hidden="true" className={`w-12 shrink-0 rounded-full p-1 ${enabled ? "bg-[#0071c8]" : "bg-[#637e97]"}`}>
            <span className={`block size-5 rounded-full bg-white shadow-sm motion-safe:transition-transform ${enabled ? "translate-x-5" : ""}`} />
          </span>
        </button>
        <p id="analytics-info" className="text-sm leading-6">{t("optionalInfo")}</p>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="button" disabled={consent === undefined} onClick={save}
          className="privacy-cta-primary cursor-pointer max-w-full">{t("save")}</button>
        <span role="status" className={result === "error" ? "text-sm text-red-800" : "text-sm text-emerald-800"}>
          {result === "error" ? t("failed") : result && result === consent ? t("saved") : ""}
        </span>
      </div>
    </div>
  );
}
