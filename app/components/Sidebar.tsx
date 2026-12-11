"use client";

export type DashboardTab = "overview" | "ga" | "hubspot";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings: (section?: "ga" | "hubspot") => void;
  isConfigured: boolean;
  isHubSpotEnabled: boolean;
  activeTab: DashboardTab;
  onSelectTab: (tab: DashboardTab) => void;
}

export function Sidebar({
  isOpen,
  onClose,
  onOpenSettings,
  isConfigured,
  isHubSpotEnabled,
  activeTab,
  onSelectTab,
}: SidebarProps) {
  return (
    <aside
      aria-label="Sidebar navigation"
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-800/80 bg-zinc-950 transition-transform duration-300 ease-in-out ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 3v18h18" />
              <path d="m19 9-5 5-4-4-3 3" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-zinc-100">
            Insight
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Collapse sidebar"
          title="Collapse sidebar"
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
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3">
        <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
          Dashboards
        </p>
        <button
          type="button"
          onClick={() => onSelectTab("overview")}
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
            activeTab === "overview"
              ? "bg-zinc-900 text-zinc-100 ring-1 ring-zinc-800"
              : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
          }`}
        >
          <span>All Data Overview</span>
        </button>
        <button
          type="button"
          onClick={() => onSelectTab("ga")}
          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
            activeTab === "ga"
              ? "bg-zinc-900 text-zinc-100 ring-1 ring-zinc-800"
              : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            Google Analytics
          </span>
        </button>
        {isHubSpotEnabled && (
          <button
            type="button"
            onClick={() => onSelectTab("hubspot")}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
              activeTab === "hubspot"
                ? "bg-zinc-900 text-zinc-100 ring-1 ring-zinc-800"
                : "text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-200"
            }`}
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              HubSpot
            </span>
          </button>
        )}

        <div className="pt-4">
          <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
            Integrations
          </p>
          <button
            type="button"
            onClick={() => onOpenSettings("hubspot")}
            className="flex w-full items-center justify-between rounded-lg border border-dashed border-zinc-800 px-3 py-2 text-left text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-900/60 hover:text-zinc-100"
          >
            <span className="flex items-center gap-2">
              <svg
                className="h-3.5 w-3.5 text-zinc-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5v14" />
                <path d="M5 12h14" />
              </svg>
              {isHubSpotEnabled ? "Manage Integrations" : "Add Integration"}
            </span>
          </button>
        </div>
      </nav>

      {/* Bottom Settings Button */}
      <div className="mt-auto border-t border-zinc-800/80 p-3">
        <button
          type="button"
          onClick={() => onOpenSettings("ga")}
          className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-zinc-100"
        >
          <span className="flex items-center gap-2.5">
            <svg
              className="h-4 w-4 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            Settings
          </span>
          {isConfigured && (
            <span
              className="h-2 w-2 rounded-full bg-emerald-400"
              title="Google Analytics configured"
            />
          )}
        </button>
      </div>
    </aside>
  );
}
