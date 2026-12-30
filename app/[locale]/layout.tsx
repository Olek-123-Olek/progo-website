import { MotionVisibility } from "@/components/ui/MotionVisibility";
import type { Metadata } from "next";
import { ConsentAndAnalytics } from "@/components/analytics/ConsentAndAnalytics";
import { SiteBackdrop } from "@/components/ui/SiteBackdrop";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import { routing, type Locale } from "@/i18n/routing";
import { localeAlternates, openGraphLocale, socialImage } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const image = socialImage(locale, "home");

  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    openGraph: {
      locale: openGraphLocale(locale),
      images: [image],
      title: `ProGo — ${t("ogTitle")}`,
      description: t("ogDescription"),
      type: "website",
      siteName: "ProGo",
      url: `${SITE_URL}/${locale}`,
    },
    alternates: localeAlternates(locale),
    twitter: {
      images: [image],
      card: "summary_large_image",
      title: `ProGo — ${t("ogTitle")}`,
      description: t("ogDescription"),
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-navy-950 text-text-primary`}
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <MotionVisibility />
          <SiteBackdrop />
          <div className="relative z-10">
            {children}
            <ConsentAndAnalytics />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
