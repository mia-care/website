"use client";

import { OPEN_COOKIE_PREFERENCES_EVENT } from "./CookieBanner";

const LABEL = {
  en: "Cookie preferences",
  it: "Preferenze cookie",
};

export function CookiePreferencesButton({ locale = "en" }: { locale?: "en" | "it" }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_PREFERENCES_EVENT))}
      className="text-xs transition-colors hover:text-text-primary"
      style={{ color: "var(--text-secondary)" }}
    >
      {LABEL[locale]}
    </button>
  );
}
