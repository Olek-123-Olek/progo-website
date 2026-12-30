import { locales, type Locale } from "@/i18n/routing";

// Keep previously shared preview URLs working without overriding page metadata.
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) return new Response(null, { status: 404 });
  return new Response(null, { status: 307, headers: { Location: `/social/${locale}-home.jpg` } });
}
