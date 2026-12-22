"use client";

import { useEffect, useRef, useState } from "react";

const CONSENT_KEY = "mifam-cookie-consent";
const POLICY_VERSION = "2026-10-24";
const CONSENT_LIFETIME = 180 * 24 * 60 * 60 * 1000;

type OptionalPreferences = {
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
};

type ConsentRecord = OptionalPreferences & {
  necessary: true;
  policyVersion: string;
  chosenAt: string;
};

const necessaryOnly: OptionalPreferences = {
  functional: false,
  analytics: false,
  marketing: false,
};

function hasGlobalPrivacyControl() {
  if (typeof navigator === "undefined") return false;
  return (
    navigator as Navigator & { globalPrivacyControl?: boolean }
  ).globalPrivacyControl === true;
}

function parseConsent(value: unknown): ConsentRecord | null {
  if (typeof value !== "object" || value === null) return null;
  const record = value as Record<string, unknown>;
  const chosenAt =
    typeof record.chosenAt === "string" ? Date.parse(record.chosenAt) : NaN;

  if (
    record.necessary !== true ||
    record.policyVersion !== POLICY_VERSION ||
    !Number.isFinite(chosenAt) ||
    chosenAt > Date.now() ||
    Date.now() - chosenAt >= CONSENT_LIFETIME ||
    typeof record.functional !== "boolean" ||
    typeof record.analytics !== "boolean" ||
    typeof record.marketing !== "boolean"
  ) {
    return null;
  }

  return {
    necessary: true,
    functional: record.functional,
    analytics: record.analytics,
    marketing: record.marketing,
    policyVersion: POLICY_VERSION,
    chosenAt: new Date(chosenAt).toISOString(),
  };
}

function makeRecord(preferences: OptionalPreferences): ConsentRecord {
  const allowedPreferences = hasGlobalPrivacyControl()
    ? necessaryOnly
    : preferences;

  return {
    necessary: true,
    ...allowedPreferences,
    policyVersion: POLICY_VERSION,
    chosenAt: new Date().toISOString(),
  };
}

function saveRecord(record: ConsentRecord) {
  window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
}

export default function CookieConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [globalPrivacyControl, setGlobalPrivacyControl] = useState(false);
  const [preferences, setPreferences] =
    useState<OptionalPreferences>(necessaryOnly);
  const [error, setError] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const gpc = hasGlobalPrivacyControl();
    setGlobalPrivacyControl(gpc);

    try {
      const stored = window.localStorage.getItem(CONSENT_KEY);
      let parsed: unknown = null;
      if (stored) {
        try {
          parsed = JSON.parse(stored);
        } catch {
          window.localStorage.removeItem(CONSENT_KEY);
        }
      }
      const consent = parseConsent(parsed);
      if (stored && !consent) {
        window.localStorage.removeItem(CONSENT_KEY);
      }
      if (consent) {
        if (
          gpc &&
          (consent.functional || consent.analytics || consent.marketing)
        ) {
          saveRecord(makeRecord(necessaryOnly));
          setPreferences(necessaryOnly);
        } else {
          setPreferences({
            functional: consent.functional,
            analytics: consent.analytics,
            marketing: consent.marketing,
          });
        }
        setBannerVisible(false);
      } else {
        setBannerVisible(true);
      }
    } catch {
      setError(
        "MiFam could not read saved cookie preferences. Optional categories remain off until your choice can be saved.",
      );
      setBannerVisible(true);
    }

    const openPreferences = () => {
      setBannerVisible(true);
      setPreferences((current) => ({ ...current }));
      setPreferencesOpen(true);
    };
    window.addEventListener("mifam:open-cookie-preferences", openPreferences);
    return () => {
      window.removeEventListener(
        "mifam:open-cookie-preferences",
        openPreferences,
      );
    };
  }, []);

  useEffect(() => {
    if (preferencesOpen && dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  }, [preferencesOpen]);

  function openPreferences() {
    setError("");
    setPreferencesOpen(true);
  }

  function savePreferences(nextPreferences: OptionalPreferences) {
    const record = makeRecord(nextPreferences);
    try {
      saveRecord(record);
      setPreferences({
        functional: record.functional,
        analytics: record.analytics,
        marketing: record.marketing,
      });
      setError("");
      setBannerVisible(false);
      setPreferencesOpen(false);
      dialogRef.current?.close();
    } catch {
      setPreferences(necessaryOnly);
      setError(
        "MiFam could not save your choice. Optional categories remain off; enable site storage and try again.",
      );
      setBannerVisible(true);
    }
  }

  function updatePreference(
    category: keyof OptionalPreferences,
    enabled: boolean,
  ) {
    setPreferences((current) => ({ ...current, [category]: enabled }));
  }

  return (
    <>
      {bannerVisible && (
        <aside className="cookie-banner" aria-label="Cookie preferences">
          <div className="cookie-banner-copy">
            <h2>Privacy choices</h2>
            <p>
              MiFam uses necessary browser storage to remember your choices.
              With your permission, optional categories can be recorded; no
              optional trackers are currently enabled on this website. You can
              change your preferences at any time.
            </p>
            <a href="/cookies">Read our Cookie Policy</a>
            {globalPrivacyControl && (
              <p className="cookie-status" role="status">
                Global Privacy Control is on. Optional categories will remain
                off.
              </p>
            )}
            {error && (
              <p className="cookie-status" role="alert">
                {error}
              </p>
            )}
          </div>
          <div className="cookie-banner-actions">
            <button
              type="button"
              className="cookie-button cookie-button-secondary"
              onClick={() => savePreferences(necessaryOnly)}
            >
              Accept Necessary Only
            </button>
            <button
              type="button"
              className="cookie-button cookie-button-secondary"
              onClick={() => savePreferences(necessaryOnly)}
            >
              Reject Optional
            </button>
            <button
              type="button"
              className="cookie-button cookie-button-secondary"
              onClick={openPreferences}
            >
              Manage Preferences
            </button>
            <button
              type="button"
              className="cookie-button cookie-button-primary"
              onClick={() =>
                savePreferences({
                  functional: true,
                  analytics: true,
                  marketing: true,
                })
              }
              disabled={globalPrivacyControl}
            >
              Accept All
            </button>
          </div>
        </aside>
      )}

      <dialog
        className="cookie-dialog"
        ref={dialogRef}
        aria-labelledby="cookie-dialog-title"
        aria-describedby="cookie-dialog-description"
        onClose={() => setPreferencesOpen(false)}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            savePreferences(preferences);
          }}
        >
          <div className="cookie-dialog-heading">
            <div>
              <p className="cookie-dialog-kicker">MIFAM PRIVACY</p>
              <h2 id="cookie-dialog-title">Manage cookie preferences</h2>
            </div>
            <button
              type="button"
              className="cookie-dialog-close"
              aria-label="Close cookie preferences"
              onClick={() => {
                setPreferencesOpen(false);
                dialogRef.current?.close();
              }}
            >
              ×
            </button>
          </div>
          <p id="cookie-dialog-description">
            Necessary storage keeps your selected preferences. Optional
            categories are not connected to any trackers on this prototype.
            Choosing a category will not activate a tracker.
          </p>
          <div className="cookie-category">
            <div>
              <strong>Necessary</strong>
              <p>
                Honors this preference record for 180 days. Expired records
                are ignored when you return.
              </p>
            </div>
            <span className="cookie-always-on">Always on</span>
          </div>
          {(
            [
              ["functional", "Functional", "Optional site preferences."],
              ["analytics", "Analytics", "Usage measurement and diagnostics."],
              [
                "marketing",
                "Advertising and marketing",
                "Advertising or campaign measurement.",
              ],
            ] as const
          ).map(([category, label, description]) => (
            <label className="cookie-category" key={category}>
              <span>
                <strong>{label}</strong>
                <span className="cookie-category-description">
                  {description}
                </span>
              </span>
              <input
                type="checkbox"
                checked={preferences[category]}
                disabled={globalPrivacyControl}
                onChange={(event) =>
                  updatePreference(category, event.target.checked)
                }
              />
            </label>
          ))}
          {globalPrivacyControl && (
            <p className="cookie-status" role="status">
              Your browser&apos;s Global Privacy Control signal keeps optional
              categories off.
            </p>
          )}
          <p className="cookie-dialog-note">
            See the <a href="/cookies">Cookie Policy</a> for details.
          </p>
          <div className="cookie-dialog-actions">
            <button
              type="button"
              className="cookie-button cookie-button-secondary"
              onClick={() => savePreferences(necessaryOnly)}
            >
              Reject Optional
            </button>
            <button type="submit" className="cookie-button cookie-button-primary">
              Save my choices
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
