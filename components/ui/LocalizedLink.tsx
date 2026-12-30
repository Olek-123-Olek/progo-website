"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { useState, type ReactNode } from "react";

type Props = {
  href: "/start" | "/privacy" | "/privacy-choices";
  className?: string;
  children: ReactNode;
};

// Same-language destinations always use the current route's locale prefix.
export function LocalizedLink({ href, ...props }: Props) {
  const locale = useLocale();
  const [intent, setIntent] = useState(false);
  const prepare = href === "/start" ? () => setIntent(true) : undefined;
  return (
    <Link
      href={`/${locale}${href}`}
      prefetch={intent && href === "/start" ? null : false}
      onMouseEnter={prepare}
      onFocus={prepare}
      onTouchStart={prepare}
      {...props}
    />
  );
}
