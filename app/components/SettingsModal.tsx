"use client";

import { useEffect, useState } from "react";

export interface GAConfig {
  propertyId: string;
  measurementId: string;
  serviceAccountEmail: string;
  apiSecret: string;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: GAConfig;
  onSave: (config: GAConfig) => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  config,
  onSave,
}: SettingsModalProps) {
  const [form, setForm] = useState<GAConfig>(config);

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
    onSave(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ga-settings-title"
    >
      <div
        className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-zinc-800 pb-4">
          <div>
            <h2
              id="ga-settings-title"
              className="text-base font-semibold text-zinc-50"
            >
              Google Analytics Settings
            </h2>
            <p className="mt-0.5 text-xs text-zinc-400">
              Configure your GA4 connection credentials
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

        <form onSubmit={handleSubmit} className="space-y-4">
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
              onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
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
              onChange={(e) => setForm({ ...form, apiSecret: e.target.value })}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-blue-500"
            />
          </div>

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
