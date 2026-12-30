import Link from "next/link";
import { useLocale } from "next-intl";
import type { ReactNode } from "react";

type Props = {
  href: "/start" | "/privacy" | "/privacy-choices";
  className?: string;
  children: ReactNode;
};

// Same-language destinations always use the current route's locale prefix.
export function LocalizedLink({ href, ...props }: Props) {
  const locale = useLocale();
  return <Link href={`/${locale}${href}`} {...props} />;
}
