import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { locales, routing } from "./i18n/routing";
import { localeAlternates } from "./lib/metadata";

const handleLocale = createMiddleware({ ...routing, alternateLinks: false });

export default function middleware(request: NextRequest) {
  const response = handleLocale(request);
  const [, prefix, ...segments] = request.nextUrl.pathname.split("/");
  const locale = locales.find((value) => value === prefix);
  if (locale && !response.headers.has("location") && segments.length <= 1) {
    const path = segments[0] ?? "";
    if (["", "start", "privacy", "privacy-choices"].includes(path)) {
      // Share the canonical URLs and x-default with the HTML and sitemap.
      const { languages } = localeAlternates(locale, path);
      response.headers.set("Link", Object.entries(languages)
        .map(([lang, url]) => '<' + url + '>; rel="alternate"; hreflang="' + lang + '"')
        .join(", "));
    }
  }
  return response;
}

export const config = {
  // Route short public URLs through the same language negotiation.
  matcher: [
    "/",
    "/start",
    "/privacy",
    "/privacy-choices",
    "/(de|it|fr|uk|pl|en)/:path*",
  ],
};
