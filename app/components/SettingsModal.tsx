"use client";

import { useEffect, useState } from "react";

export interface GAConfig {
  propertyId: string;
  measurementId: string;
  serviceAccountEmail: string;
  apiSecret: string;
}

export interface HubSpotConfig {
  enabled: boolean;
  portalId: string;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GAConfig;
  hubspotConfig: HubSpotConfig;
  initialSection?: "ga" | "hubspot";
  onSave: (config: GAConfig, hubspotConfig: HubSpotConfig) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  config,
  hubspotConfig,
  initialSection = "ga",
  onSave,
}: SettingsModalProps) {
  const [form, setForm] = useState<GAConfig>(config);
  const [hsForm, setHsForm] = useState<HubSpotConfig>(hubspotConfig);
  const [activeSection, setActiveSection] = useState<"ga" | "hubspot">(
    initialSection
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form, hsForm);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="integrations-settings-title"
    >
      <div
        className="w-full max-w-lg rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="integrations-settings-title"
              className="text-base font-semibold text-zinc-50"
            >
              Integrations &amp; Settings
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Connect and configure data sources for your dashboard
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings modal"
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-200"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Integration Selector Tabs */}
        <div className="mb-5 flex gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-1">
          <button
            type="button"
            onClick={() => setActiveSection("ga")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              activeSection === "ga"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Google Analytics
          </button>
          <button
            type="button"
            onClick={() => setActiveSection("hubspot")}
            className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              activeSection === "hubspot"
                ? "bg-zinc-800 text-zinc-100"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                hsForm.enabled ? "bg-orange-400" : "bg-zinc-600"
              }`}
            />
            HubSpot
            {hsForm.enabled && (
              <span className="rounded bg-orange-500/15 px-1.5 py-0.5 text-[10px] text-orange-300">
                Active
              </span>
            )}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {activeSection === "ga" ? (
            <>
              <div>
                <label
                  htmlFor="ga-property-id"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  GA4 Property ID
                </label>
                <input
                  id="ga-property-id"
                  type="text"
                  placeholder="e.g. 123456789"
                  value={form.propertyId}
                  onChange={(e) =>
                    setForm({ ...form, propertyId: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="ga-measurement-id"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Measurement ID
                </label>
                <input
                  id="ga-measurement-id"
                  type="text"
                  placeholder="e.g. G-XXXXXXXXXX"
                  value={form.measurementId}
                  onChange={(e) =>
                    setForm({ ...form, measurementId: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="ga-service-email"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Service Account Email
                </label>
                <input
                  id="ga-service-email"
                  type="email"
                  placeholder="analytics@project.iam.gserviceaccount.com"
                  value={form.serviceAccountEmail}
                  onChange={(e) =>
                    setForm({ ...form, serviceAccountEmail: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="ga-api-secret"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  API Secret / Private Key
                </label>
                <input
                  id="ga-api-secret"
                  type="password"
                  placeholder="••••••••••••••••"
                  value={form.apiSecret}
                  onChange={(e) =>
                    setForm({ ...form, apiSecret: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-blue-500"
                />
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                <div>
                  <h3 className="text-sm font-medium text-zinc-100">
                    HubSpot CRM &amp; Marketing
                  </h3>
                  <p className="mt-1 text-xs text-zinc-400">
                    Add HubSpot contacts, deal pipeline, and lead source
                    analytics. Uses simulated mock data for this initial phase.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={hsForm.enabled}
                  onClick={() =>
                    setHsForm({ ...hsForm, enabled: !hsForm.enabled })
                  }
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    hsForm.enabled ? "bg-orange-500" : "bg-zinc-700"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
                      hsForm.enabled ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              <div>
                <label
                  htmlFor="hubspot-portal-id"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  HubSpot Portal ID (Optional)
                </label>
                <input
                  id="hubspot-portal-id"
                  type="text"
                  placeholder="e.g. 48291034 (uses mock data)"
                  value={hsForm.portalId}
                  onChange={(e) =>
                    setHsForm({ ...hsForm, portalId: e.target.value })
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-orange-500"
                />
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-blue-500"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
