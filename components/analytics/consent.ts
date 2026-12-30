import { useSyncExternalStore } from "react";

const key = "progo-cookie-consent";
const change = "progo-consent-change";
export type Consent = "essential" | "analytics";

function read(): Consent | null {
  try {
    const value = localStorage.getItem(key);
    return value === "essential" || value === "analytics" ? value : null;
  } catch {
    return null;
  }
}

function subscribe(update: () => void) {
  window.addEventListener(change, update);
  window.addEventListener("storage", update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener(change, update);
    window.removeEventListener("storage", update);
    window.removeEventListener("pageshow", update);
  };
}

export function useConsent() {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function saveConsent(value: Consent) {
  try {
    localStorage.setItem(key, value);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(change));
  return true;
}

// Already loaded scripts can outlive the React components that injected them.
export function checkConsent<T>(event: T) {
  return read() === "analytics" ? event : null;
}
