"use client";

import type { AnalyticsSnapshot } from "../lib/mockAnalytics";
import type { HubSpotSnapshot } from "../lib/mockHubspot";
import { RealtimeChart } from "./RealtimeChart";

interface OverviewDashboardProps {
  gaSnapshot: AnalyticsSnapshot;
  hubspotSnapshot: HubSpotSnapshot;
  isHubSpotEnabled: boolean;
  isLive: boolean;
  onEnableHubSpot: () => void;
  onSelectTab: (tab: "ga" | "hubspot") => void;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function OverviewDashboard({
  gaSnapshot,
  hubspotSnapshot,
  isHubSpotEnabled,
  isLive,
  onEnableHubSpot,
  onSelectTab,
}: OverviewDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Unified KPI Row */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-zinc-400">Active Users</p>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-medium text-blue-300">
              GA4
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums text-zinc-50">
              {gaSnapshot.activeUsers}
            </span>
            <span className="text-xs font-medium text-emerald-400">
              +{gaSnapshot.activeUsersDelta}%
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {gaSnapshot.pageviewsPerMin} pageviews/min
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-zinc-400">
              Site Conversions
            </p>
            <span className="rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-medium text-blue-300">
              GA4
            </span>
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums text-zinc-50">
              {gaSnapshot.conversionsLast30Min}
            </span>
            <span className="text-xs text-zinc-400">Last 30m</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {gaSnapshot.totalPageviewsWindow.toLocaleString()} total pageviews
          </p>
        </div>

        {isHubSpotEnabled ? (
          <>
            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-400">
                  Open Pipeline
                </p>
                <span className="rounded bg-orange-500/15 px-1.5 py-0.5 text-[10px] font-medium text-orange-300">
                  HubSpot
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold tabular-nums text-zinc-50">
                  {formatCurrency(hubspotSnapshot.openPipelineValue)}
                </span>
                <span className="text-xs font-medium text-emerald-400">
                  {hubspotSnapshot.closedWonCount} won
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {formatCurrency(hubspotSnapshot.closedWonValue)} closed (30d)
              </p>
            </div>

            <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-zinc-400">
                  New CRM Leads
                </p>
                <span className="rounded bg-orange-500/15 px-1.5 py-0.5 text-[10px] font-medium text-orange-300">
                  HubSpot
                </span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-semibold tabular-nums text-zinc-50">
                  {hubspotSnapshot.newLeads30d}
                </span>
                <span className="text-xs font-medium text-emerald-400">
                  +{hubspotSnapshot.newLeadsDelta}%
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {hubspotSnapshot.totalContacts.toLocaleString()} total contacts
              </p>
            </div>
          </>
        ) : (
          <div className="col-span-1 flex flex-col justify-between rounded-xl border border-dashed border-zinc-800 bg-zinc-900/30 p-4 sm:col-span-2">
            <div>
              <p className="text-xs font-semibold text-zinc-200">
                Connect HubSpot CRM
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Add HubSpot to combine CRM pipeline, leads, and deal revenue
                with your Google Analytics traffic.
              </p>
            </div>
            <div className="mt-3">
              <button
                type="button"
                onClick={onEnableHubSpot}
                className="rounded-lg bg-orange-500/15 px-3 py-1.5 text-xs font-medium text-orange-300 ring-1 ring-orange-500/30 transition hover:bg-orange-500/25"
              >
                + Add HubSpot (Mock Data)
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Combined Traffic Chart */}
      <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-zinc-100">
              Real-time Traffic &amp; Engagement
            </h2>
            <p className="text-xs text-zinc-400">
              Google Analytics live activity stream
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectTab("ga")}
            className="text-xs font-medium text-blue-400 hover:text-blue-300"
          >
            View full GA4 report →
          </button>
        </div>
        <RealtimeChart data={gaSnapshot.series} isLive={isLive} />
      </section>

      {/* Side-by-side Integration Summaries */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-100">
              Top Traffic Sources (GA4)
            </h2>
            <button
              type="button"
              onClick={() => onSelectTab("ga")}
              className="text-xs text-zinc-400 hover:text-zinc-200"
            >
              Details
            </button>
          </div>
          <div className="space-y-3">
            {gaSnapshot.trafficSources.slice(0, 4).map((src) => (
              <div
                key={src.source}
                className="flex items-center justify-between text-xs"
              >
                <span className="text-zinc-300">{src.source}</span>
                <span className="font-medium tabular-nums text-zinc-100">
                  {src.users} users
                </span>
              </div>
            ))}
          </div>
        </div>

        {isHubSpotEnabled && (
          <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-100">
                Top Pipeline Deals (HubSpot)
              </h2>
              <button
                type="button"
                onClick={() => onSelectTab("hubspot")}
                className="text-xs text-orange-400 hover:text-orange-300"
              >
                View HubSpot →
              </button>
            </div>
            <div className="space-y-3">
              {hubspotSnapshot.recentDeals.slice(0, 4).map((deal) => (
                <div
                  key={deal.id}
                  className="flex items-center justify-between text-xs"
                >
                  <div className="truncate pr-3">
                    <span className="font-medium text-zinc-200">
                      {deal.name}
                    </span>
                    <span className="ml-2 text-zinc-500">{deal.company}</span>
                  </div>
                  <span className="shrink-0 font-medium tabular-nums text-zinc-100">
                    {formatCurrency(deal.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
