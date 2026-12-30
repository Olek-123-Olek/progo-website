"use client";

import { useEffect, useState } from "react";
import styles from "./ViewCounter.module.css";
import { useLocale, useTranslations } from "next-intl";

type ViewStats = { day: string; today: number; month: number };

const POLL_MS = 15_000;
const VISIT_KEY = "progo-visit";

async function fetchViewStats(visit?: { day: string; id: string }): Promise<ViewStats> {
  const response = await fetch("/api/views", {
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
    ...(visit && {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(visit),
    }),
  });
  if (!response.ok) throw new Error("View stats unavailable");
  const data = await response.json();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.day) ||
      !Number.isSafeInteger(data.today) || !Number.isSafeInteger(data.month)) {
    throw new Error("Invalid view stats");
  }
  return data;
}

// Persist the pending ID before sending. A lost response can then be
// retried from any tab without counting a second visit.
async function countVisit(day: string) {
  if (!navigator.locks || !crypto.randomUUID) return;
  return navigator.locks.request(VISIT_KEY, async () => {
    const raw = localStorage.getItem(VISIT_KEY) ?? "";
    const saved = /^\d{4}-\d{2}-\d{2}(:[a-f0-9-]{36})?$/.test(raw) ? raw : "";
    if (saved === day || saved.slice(0, 10) > day) return;
    if (!saved && sessionStorage.getItem("progo-view-" + day) === "1") {
      // Preserve a visit already counted by the previous site in this tab.
      localStorage.setItem(VISIT_KEY, day);
      return;
    }
    const id = saved.startsWith(day + ":") ? saved.slice(11) : crypto.randomUUID();
    localStorage.setItem(VISIT_KEY, day + ":" + id);
    const stats = await fetchViewStats({ day, id });
    if (stats.day === day) localStorage.setItem(VISIT_KEY, day);
    return stats;
  });
}

export function ViewCounter() {
  const t = useTranslations("viewCounter");
  const locale = useLocale();
  const [stats, setStats] = useState<ViewStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let busy = false;

    async function refresh() {
      if (busy || document.visibilityState !== "visible") return;
      busy = true;
      try {
        const current = await fetchViewStats();
        if (cancelled || document.visibilityState !== "visible") return;
        const updated = await countVisit(current.day).catch(() => undefined);
        if (!cancelled) setStats(updated ?? current);
      } catch {
        // Keep the last confirmed totals, or show a dash on first load.
      } finally {
        busy = false;
        if (!cancelled) setLoading(false);
      }
    }

    const initial = window.setTimeout(refresh, 0);
    const intervalId = setInterval(refresh, POLL_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      cancelled = true;
      window.clearTimeout(initial);
      clearInterval(intervalId);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const format = (value: number | null) =>
    value !== null ? new Intl.NumberFormat(locale).format(value) : loading ? "···" : "—";

  return (
    <div role="group" aria-label={t("ariaLabel")} title={t("ariaLabel")}
      className="flex w-fit items-center gap-3 rounded-2xl border border-blue-100 bg-[#f2f8ff] px-3 py-1.5">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#006ecb" strokeWidth="1.5" aria-hidden="true">
        <path d="M1 10s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Z"/>
        <circle cx="10" cy="10" r="2.6"/>
      </svg>
      {(["today", "month"] as const).map(key => (
        <span key={key} className="grid justify-items-center leading-tight last:border-l last:border-blue-200 last:pl-3">
          <strong key={stats?.[key]} className={styles.value}>{format(stats?.[key] ?? null)}</strong>
          <span className="whitespace-nowrap text-[11px] text-[#44617c]">{t(key)}</span>
        </span>
      ))}
    </div>
  );
}
