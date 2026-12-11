"use client";

import { useEffect, useState } from "react";
import { RealtimeChart } from "./components/RealtimeChart";
import { Sidebar, type DashboardTab } from "./components/Sidebar";
import {
  SettingsModal,
  type GAConfig,
  type HubSpotConfig,
} from "./components/SettingsModal";
import { HubSpotDashboard } from "./components/HubSpotDashboard";
import { OverviewDashboard } from "./components/OverviewDashboard";
import {
  createInitialSnapshot,
  generateNextSnapshot,
  type AnalyticsSnapshot,
} from "./lib/mockAnalytics";
import { createHubSpotSnapshot } from "./lib/mockHubspot";

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs.toString().padStart(2, "0")}s`;
}

const EMPTY_GA_CONFIG: GAConfig = {
  propertyId: "",
  measurementId: "",
  serviceAccountEmail: "",
  apiSecret: "",
};

const EMPTY_HUBSPOT_CONFIG: HubSpotConfig = {
  enabled: false,
  portalId: "",
};

const GA_CONFIG_STORAGE_KEY = "insight_ga_config";
const HUBSPOT_CONFIG_STORAGE_KEY = "insight_hubspot_config";

export default function Home() {
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot>(createInitialSnapshot);
  const [hubspotSnapshot] = useState(createHubSpotSnapshot);
  const [isLive, setIsLive] = useState(true);
  const [intervalMs, setIntervalMs] = useState(2500);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settingsSection, setSettingsSection] = useState<"ga" | "hubspot">("ga");
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [gaConfig, setGaConfig] = useState<GAConfig>(() => {
    if (typeof window === "undefined") return EMPTY_GA_CONFIG;
    try {
      const saved = localStorage.getItem(GA_CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...EMPTY_GA_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore invalid stored config
    }
    return EMPTY_GA_CONFIG;
  });

  const [hubspotConfig, setHubspotConfig] = useState<HubSpotConfig>(() => {
    if (typeof window === "undefined") return EMPTY_HUBSPOT_CONFIG;
    try {
      const saved = localStorage.getItem(HUBSPOT_CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...EMPTY_HUBSPOT_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore invalid stored config
    }
    return EMPTY_HUBSPOT_CONFIG;
  });

  const handleSaveSettings = (
    nextConfig: GAConfig,
    nextHubSpotConfig: HubSpotConfig
  ) => {
    setGaConfig(nextConfig);
    setHubspotConfig(nextHubSpotConfig);
    if (!nextHubSpotConfig.enabled && activeTab === "hubspot") {
      setActiveTab("overview");
    }
    try {
      localStorage.setItem(GA_CONFIG_STORAGE_KEY, JSON.stringify(nextConfig));
      localStorage.setItem(
        HUBSPOT_CONFIG_STORAGE_KEY,
        JSON.stringify(nextHubSpotConfig)
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleOpenSettings = (section: "ga" | "hubspot" = "ga") => {
    setSettingsSection(section);
    setIsSettingsOpen(true);
  };

  const handleQuickEnableHubSpot = () => {
    const next = { ...hubspotConfig, enabled: true };
    setHubspotConfig(next);
    setActiveTab("hubspot");
    try {
      localStorage.setItem(HUBSPOT_CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const isGaConfigured = Boolean(
    gaConfig.propertyId.trim() && gaConfig.measurementId.trim()
  );

  useEffect(() => {
    if (!isLive) return;
    const id = setInterval(() => {
      setSnapshot((prev) => generateNextSnapshot(prev));
    }, intervalMs);
    return () => clearInterval(id);
  }, [isLive, intervalMs]);

  const maxPageUsers = Math.max(...snapshot.topPages.map((p) => p.activeUsers), 1);
  const totalSourceUsers = snapshot.trafficSources.reduce((s, x) => s + x.users, 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpenSettings={handleOpenSettings}
        isConfigured={isGaConfigured}
        isHubSpotEnabled={hubspotConfig.enabled}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {isSettingsOpen && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          config={gaConfig}
          hubspotConfig={hubspotConfig}
          initialSection={settingsSection}
          onSave={handleSaveSettings}
        />
      )}

      <div
        className={`transition-[padding] duration-300 ease-in-out ${
          isSidebarOpen ? "lg:pl-64" : "pl-0"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Header */}
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
          <div>
            <div className="flex items-center gap-2.5">
              {!isSidebarOpen && (
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(true)}
                  aria-label="Open sidebar"
                  title="Open sidebar"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:bg-zinc-800 hover:text-zinc-100"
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
                    <path d="M3 12h18" />
                    <path d="M3 6h18" />
                    <path d="M3 18h18" />
                  </svg>
                </button>
              )}
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30">
                <svg
                  className="h-4 w-4"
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
              <h1 className="text-xl font-semibold tracking-tight text-zinc-50">
                Insight Analytics
              </h1>
              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs font-medium text-zinc-400">
                GA4 · Mock Data
              </span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">
              Real-time overview for <span className="text-zinc-200">insight.app</span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <select
              aria-label="Update interval"
              value={intervalMs}
              onChange={(e) => setIntervalMs(Number(e.target.value))}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-300 outline-none focus:border-blue-500"
            >
              <option value={1000}>1s updates</option>
              <option value={2500}>2.5s updates</option>
              <option value={5000}>5s updates</option>
            </select>

            <button
              type="button"
              onClick={() => setIsLive((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition ${
                isLive
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                  : "border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isLive ? "animate-pulse bg-emerald-400" : "bg-zinc-500"
                }`}
              />
              {isLive ? "Live" : "Paused"}
            </button>
          </div>
        </header>

        {/* Dashboard Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Dashboard views"
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-900/70 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "overview"}
              onClick={() => setActiveTab("overview")}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                activeTab === "overview"
                  ? "bg-zinc-800 text-zinc-50 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "ga"}
              onClick={() => setActiveTab("ga")}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                activeTab === "ga"
                  ? "bg-zinc-800 text-zinc-50 shadow-sm"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
              Google Analytics
            </button>
            {hubspotConfig.enabled && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "hubspot"}
                onClick={() => setActiveTab("hubspot")}
                className={`flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  activeTab === "hubspot"
                    ? "bg-zinc-800 text-zinc-50 shadow-sm"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                HubSpot
              </button>
            )}
          </div>

          {!hubspotConfig.enabled && (
            <button
              type="button"
              onClick={handleQuickEnableHubSpot}
              className="rounded-lg border border-dashed border-zinc-700 bg-zinc-900/50 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-orange-500/50 hover:bg-orange-500/10 hover:text-orange-200"
            >
              + Add HubSpot Integration
            </button>
          )}
        </div>

        {activeTab === "overview" && (
          <OverviewDashboard
            gaSnapshot={snapshot}
            hubspotSnapshot={hubspotSnapshot}
            isHubSpotEnabled={hubspotConfig.enabled}
            isLive={isLive}
            onEnableHubSpot={handleQuickEnableHubSpot}
            onSelectTab={setActiveTab}
          />
        )}

        {activeTab === "hubspot" && hubspotConfig.enabled && (
          <HubSpotDashboard data={hubspotSnapshot} />
        )}

        {activeTab === "ga" && (
          <>
        {/* KPI Cards */}
        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-400">
                Active Users Right Now
              </span>
              <span
                className={`rounded-full px-2 py-0.5 font-mono text-xs ${
                  snapshot.activeUsersDelta >= 0
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-rose-500/10 text-rose-400"
                }`}
              >
                {snapshot.activeUsersDelta >= 0 ? "+" : ""}
                {snapshot.activeUsersDelta}%
              </span>
            </div>
            <div className="mt-2 font-mono text-3xl font-semibold text-zinc-50">
              {snapshot.activeUsers}
            </div>
            <div className="mt-3">
              <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="bg-blue-500"
                  style={{ width: `${snapshot.devices.desktop}%` }}
                  title={`Desktop ${snapshot.devices.desktop}%`}
                />
                <div
                  className="bg-emerald-500"
                  style={{ width: `${snapshot.devices.mobile}%` }}
                  title={`Mobile ${snapshot.devices.mobile}%`}
                />
                <div
                  className="bg-amber-500"
                  style={{ width: `${snapshot.devices.tablet}%` }}
                  title={`Tablet ${snapshot.devices.tablet}%`}
                />
              </div>
              <div className="mt-1.5 flex justify-between text-[11px] text-zinc-500">
                <span>Desktop {snapshot.devices.desktop}%</span>
                <span>Mobile {snapshot.devices.mobile}%</span>
                <span>Tablet {snapshot.devices.tablet}%</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
            <span className="text-xs font-medium text-zinc-400">
              Pageviews / Interval
            </span>
            <div className="mt-2 font-mono text-3xl font-semibold text-zinc-50">
              {snapshot.pageviewsPerMin}
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Total in window:{" "}
              <span className="font-mono text-zinc-300">
                {snapshot.totalPageviewsWindow.toLocaleString()}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
            <span className="text-xs font-medium text-zinc-400">
              Avg. Engagement Time
            </span>
            <div className="mt-2 font-mono text-3xl font-semibold text-zinc-50">
              {formatDuration(snapshot.avgEngagementSeconds)}
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Across active sessions
            </p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
            <span className="text-xs font-medium text-zinc-400">
              Conversions (30m)
            </span>
            <div className="mt-2 font-mono text-3xl font-semibold text-zinc-50">
              {snapshot.conversionsLast30Min}
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Signups &amp; checkout events
            </p>
          </div>
        </section>

        {/* Real-Time Chart */}
        <section className="mb-6">
          <RealtimeChart data={snapshot.series} isLive={isLive} />
        </section>

        {/* Bottom Breakdown Grid */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Top Active Pages */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 lg:col-span-1">
            <h2 className="mb-4 text-sm font-semibold text-zinc-100">
              Top Active Pages
            </h2>
            <div className="space-y-3">
              {snapshot.topPages.map((page) => {
                const widthPct = Math.round((page.activeUsers / maxPageUsers) * 100);
                return (
                  <div key={page.path}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="truncate font-mono text-zinc-300">
                        {page.path}
                      </span>
                      <span className="ml-2 font-mono font-medium text-zinc-100">
                        {page.activeUsers}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                      <div
                        className="h-full rounded-full bg-blue-500/80 transition-all duration-500"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Traffic Sources */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <h2 className="mb-4 text-sm font-semibold text-zinc-100">
              Traffic Sources
            </h2>
            <div className="space-y-3">
              {snapshot.trafficSources.map((src) => {
                const pct = Math.round((src.users / Math.max(1, totalSourceUsers)) * 100);
                return (
                  <div
                    key={src.source}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: src.color }}
                      />
                      <div>
                        <div className="font-medium text-zinc-200">{src.source}</div>
                        <div className="text-[11px] text-zinc-500">{src.medium}</div>
                      </div>
                    </div>
                    <div className="text-right font-mono">
                      <div className="text-zinc-100">{src.users}</div>
                      <div className="text-[11px] text-zinc-500">{pct}%</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top Countries */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 p-5">
            <h2 className="mb-4 text-sm font-semibold text-zinc-100">
              Top Locations
            </h2>
            <div className="space-y-3">
              {snapshot.topCountries.map((loc) => (
                <div
                  key={loc.code}
                  className="flex items-center justify-between rounded-lg border border-zinc-800/60 bg-zinc-950/50 px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-[11px] text-zinc-300">
                      {loc.code}
                    </span>
                    <span className="text-zinc-200">{loc.country}</span>
                  </div>
                  <span className="font-mono font-medium text-zinc-100">
                    {loc.users}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
          </>
        )}
      </div>
      </div>
    </div>
  );
}
