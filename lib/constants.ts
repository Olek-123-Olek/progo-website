export const CONTACT_EMAIL = "admin@progo.one";

export const LINKS = {
  platform: process.env.NEXT_PUBLIC_PLATFORM_URL ?? "https://app.progo.one/login",
  /** Internal path — use with next-intl Link / Button (not external). */
  startAccess: "/start",
  facebook:
    "https://www.facebook.com/groups/2753527658355972/?ref=share&mibextid=wwXIfr&rdid=0uNg9NWaObutmoFf&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2Fg%2F17ou2nGA1Q%2F%3Fmibextid%3DwwXIfr",
  email: `mailto:${CONTACT_EMAIL}`,
  contact: "#contact",
} as const;

export const NAV_ITEMS = [
  { key: "whyProgo", href: "#progo-principles" },
  { key: "logistics", href: "#problem" },
  { key: "ourSolution", href: "#why-progo" },
  { key: "ecosystem", href: "#solution" },
  { key: "howItWorks", href: "#how-it-works" },
] as const;

export const MAIN_NAV_ITEMS = [
  { key: "features", href: "#features" },
  { key: "pricing", href: "#pricing" },
  { key: "faq", href: "#faq" },
  { key: "contact", href: "#contact" },
] as const;

export const PROBLEM_KEYS = [
  "portals",
  "status",
  "documents",
  "chat",
  "excel",
  "payment",
] as const;

export const SOLUTION_KEYS = [
  "map",
  "plan",
  "driver",
  "docs",
  "messages",
  "accounting",
] as const;

export const FEATURE_KEYS = [
  { key: "map", accent: "cyan", preview: "map" },
  { key: "plan", accent: "green", preview: "plan" },
  { key: "driver", accent: "red", preview: "driver" },
  { key: "docs", accent: "amber", preview: "docs" },
  { key: "messages", accent: "cyan", preview: "messages" },
  { key: "accounting", accent: "green", preview: "accounting" },
  { key: "sos", accent: "red", preview: "sos" },
  { key: "collab", accent: "cyan", preview: "collab" },
  { key: "fleet", accent: "amber", preview: "fleet" },
  { key: "monitor", accent: "red", preview: "monitor" },
] as const;

export const PRICING_TIERS = [
  { name: "START", min: 1, price: 129, staff: 2 },
  { name: "BUSINESS", min: 6, price: 199, staff: 3 },
  { name: "PROFESSIONAL", min: 16, price: 349, staff: 5 },
  { name: "FLEET", min: 31, price: 499, staff: 7 },
  { name: "ENTERPRISE", min: 51, price: 799, staff: 13 },
  { name: "CORPORATE", min: 101, price: 1499, staff: 35 },
  { name: "CUSTOM", min: 201, price: null, staff: null },
] as const;

export const HOW_IT_WORKS_STEPS = [1, 2, 3, 4] as const;

export const TRUST_ITEM_COUNT = 5;

export const COPYRIGHT_YEAR = 2026;
