"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import {
  COOKIE_PREFERENCES_EVENT,
  getStoredConsent,
  saveConsent,
  DEFAULT_PREFERENCES,
  ALL_APPROVED_PREFERENCES,
} from "@/lib/cookies";
import type { CookiePreferences } from "@/types/cookies";
export default function CookieConsent() {
  const [open, setOpen] = useState(false),
    [details, setDetails] = useState(false),
    [prefs, setPrefs] = useState<CookiePreferences>(DEFAULT_PREFERENCES);
  useEffect(() => {
    const existing = getStoredConsent();
    const id = window.setTimeout(() => {
      if (!existing) setOpen(true);
      else setPrefs(existing.preferences);
    }, 400);
    const reopen = () => {
      setPrefs(getStoredConsent()?.preferences || DEFAULT_PREFERENCES);
      setDetails(true);
      setOpen(true);
    };
    window.addEventListener(COOKIE_PREFERENCES_EVENT, reopen);
    return () => {
      clearTimeout(id);
      window.removeEventListener(COOKIE_PREFERENCES_EVENT, reopen);
    };
  }, []);
  function save(p: CookiePreferences) {
    saveConsent(p);
    setPrefs(p);
    setOpen(false);
    setDetails(false);
  }
  if (!open) return null;
  return (
    <aside
      className="cookie-dialog"
      role="dialog"
      aria-labelledby="cookie-dialog-title"
      aria-describedby="cookie-dialog-copy"
    >
      <button
        className="cookie-close"
        type="button"
        aria-label="Close and save essential-only preferences"
        onClick={() => save(DEFAULT_PREFERENCES)}
      >
        <X size={18} />
      </button>
      <h2 id="cookie-dialog-title">
        {details ? "Cookie preferences" : "Your privacy choices"}
      </h2>
      <p id="cookie-dialog-copy">
        We remember your privacy preferences locally. Optional tracking is not
        currently enabled. Closing this notice saves essential-only preferences
        and does not enable optional tracking. Read our{" "}
        <Link href="/privacy">privacy notice</Link>.
      </p>
      {details && (
        <div style={{ marginTop: 15 }}>
          <label>
            <input type="checkbox" checked disabled /> Essential preferences
          </label>
          {(["analytics", "functional", "marketing"] as const).map((k) => (
            <label key={k}>
              <input
                type="checkbox"
                checked={prefs[k]}
                onChange={(e) =>
                  setPrefs((p) => ({ ...p, [k]: e.target.checked }))
                }
              />
              {k[0].toUpperCase() + k.slice(1)}
            </label>
          ))}
        </div>
      )}
      <div className="actions">
        <button
          className="cta primary"
          type="button"
          onClick={() => save(details ? prefs : DEFAULT_PREFERENCES)}
        >
          {details ? "Save preferences" : "Essential only"}
        </button>
        <button
          className="cta secondary"
          type="button"
          onClick={() => save(ALL_APPROVED_PREFERENCES)}
        >
          Accept all
        </button>
        {!details && (
          <button
            className="cta secondary"
            type="button"
            onClick={() => setDetails(true)}
          >
            Customize
          </button>
        )}
      </div>
    </aside>
  );
}
