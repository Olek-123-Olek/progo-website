"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { CONTACT_EMAIL } from "@/lib/constants";
import type { ContactIntent } from "@/lib/contact";

type FormStatus = "idle" | "submitting" | "success" | "error";

const ROLE_KEYS = ["carrier", "shipper", "producer", "forwarder", "other"] as const;

const MIN_MESSAGE_LENGTH = 5;

const ERROR_KEYS = [
  "invalid_message",
  "invalid_name",
  "invalid_email",
  "invalid_company",
  "privacy_required",
  "invalid_role",
  "spam",
  "rate_limit",
  "send_failed",
] as const;

type ErrorKey = (typeof ERROR_KEYS)[number];

function isErrorKey(value: string): value is ErrorKey {
  return (ERROR_KEYS as readonly string[]).includes(value);
}

type ContactFormProps = {
  intent?: ContactIntent;
};

/** Homepage contact — does not require `startAccess` messages. */
export function ContactForm({ intent = "contact" }: ContactFormProps) {
  if (intent === "access") {
    return <AccessContactForm />;
  }
  return <ContactFormFields intent="contact" />;
}

function AccessContactForm() {
  const tAccess = useTranslations("startAccess");
  return <ContactFormFields intent="access" access={tAccess} />;
}

type AccessT = ReturnType<typeof useTranslations>;

function ContactFormFields({
  intent,
  access,
}: {
  intent: ContactIntent;
  access?: AccessT;
}) {
  const shared = useTranslations("contact.form");
  const home = useTranslations("contact.homeForm");
  const t = (key: string) =>
    intent === "contact" && home.has(key) ? home(key) : shared(key);
  const locale = useLocale();
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const isAccess = intent === "access";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const message = String(formData.get("message") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const role = String(formData.get("role") ?? "").trim();

    if (message.length < MIN_MESSAGE_LENGTH) {
      setErrorKey("invalid_message");
      setStatus("error");
      return;
    }

    if (isAccess && company.length < 2) {
      setErrorKey("invalid_company");
      setStatus("error");
      return;
    }

    if (isAccess && !role) {
      setErrorKey("invalid_role");
      setStatus("error");
      return;
    }

    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company,
      role,
      message,
      privacyAccepted: formData.get("privacy") === "on",
      website: String(formData.get("website") ?? ""),
      locale,
      intent,
    };

    if (!payload.privacyAccepted) {
      setErrorKey("privacy_required");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorKey(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setErrorKey(data.error ?? "send_failed");
        setStatus("error");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setErrorKey("send_failed");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="contact-form-success glass-card rounded-2xl p-8 md:p-10 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-glow/10 text-cyan-glow">
          <Icon name="check" size={28} />
        </div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">
          {isAccess && access ? access("successTitle") : t("successTitle")}
        </h3>
        <p className="text-text-secondary mb-6">
          {isAccess && access ? access("successBody") : t("successBody")}
        </p>
        <Button type="button" variant="secondary" size="sm" onClick={() => setStatus("idle")}>
          {t("sendAnother")}
        </Button>
      </div>
    );
  }

  return (
    <form className="contact-form glass-card rounded-2xl p-6 md:p-8" onSubmit={handleSubmit} noValidate>
      <div className="contact-form-grid">
        <div className="contact-field">
          <label htmlFor="contact-name" className="contact-label">
            {t("name")} <span className="text-cyan-soft">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="contact-input"
            placeholder={t("namePlaceholder")}
            disabled={status === "submitting"}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email" className="contact-label">
            {t("email")} <span className="text-cyan-soft">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="contact-input"
            placeholder={t("emailPlaceholder")}
            disabled={status === "submitting"}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-company" className="contact-label">
            {t("company")} {isAccess && <span className="text-cyan-soft">*</span>}
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            required={isAccess}
            autoComplete="organization"
            className="contact-input"
            placeholder={
              isAccess && access ? access("companyPlaceholder") : t("companyPlaceholder")
            }
            disabled={status === "submitting"}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-role" className="contact-label">
            {t("role")} {isAccess && <span className="text-cyan-soft">*</span>}
          </label>
          <select
            id="contact-role"
            name="role"
            className="contact-input contact-select"
            disabled={status === "submitting"}
            defaultValue=""
            required={isAccess}
          >
            <option value="">
              {isAccess && access ? access("rolePlaceholder") : t("rolePlaceholder")}
            </option>
            {ROLE_KEYS.map((key) => (
              <option key={key} value={key}>
                {t(`roles.${key}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="contact-field mt-4">
        <label htmlFor="contact-message" className="contact-label">
          {t("message")} <span className="text-cyan-soft">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={MIN_MESSAGE_LENGTH}
          rows={isAccess ? 7 : 5}
          className="contact-input contact-textarea"
          placeholder={
            isAccess && access ? access("messagePlaceholder") : t("messagePlaceholder")
          }
          disabled={status === "submitting"}
        />
        <p className="mt-1.5 text-xs text-text-muted">
          {isAccess && access ? access("messageHint") : t("messageHint")}
        </p>
      </div>

      <label className="contact-privacy mt-5">
        <input
          type="checkbox"
          name="privacy"
          required
          className="contact-checkbox"
          disabled={status === "submitting"}
        />
        <span>
          {t("privacyPrefix")}{" "}
          <Link prefetch={false} href="/privacy" className="text-cyan-soft hover:underline">
            {t("privacyLink")}
          </Link>{" "}
          {t("privacySuffix")}
        </span>
      </label>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="contact-honeypot"
        aria-hidden="true"
      />

      {status === "error" && (
        <div className="contact-form-error mt-4" role="alert">
          <p className="font-medium text-red-accent">{t("errorTitle")}</p>
          {errorKey === "rate_limit" ? (
            <p className="text-sm text-text-secondary mt-1">{t("rateLimit")}</p>
          ) : (
            <p className="text-sm text-text-secondary mt-1">
              {errorKey && isErrorKey(errorKey) && errorKey !== "send_failed"
                ? t(`errors.${errorKey}`)
                : `${t("errorBody")} `}
              {(errorKey === "send_failed" || !errorKey) && (
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyan-soft hover:underline">
                  {CONTACT_EMAIL}
                </a>
              )}
            </p>
          )}
        </div>
      )}

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          <Icon name="email" size={18} />
          {status === "submitting"
            ? t("submitting")
            : isAccess && access
              ? access("formSubmit")
              : t("submit")}
          {status !== "submitting" && <Icon name="arrow" size={16} className="arrow-accent" />}
        </Button>
        <p className="text-sm text-text-muted">{t("responseTime")}</p>
      </div>
    </form>
  );
}
