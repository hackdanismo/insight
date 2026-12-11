"use client";

import type { HubSpotSnapshot } from "../lib/mockHubspot";

interface HubSpotDashboardProps {
  data: HubSpotSnapshot;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function HubSpotDashboard({ data }: HubSpotDashboardProps) {
  const maxStageValue = Math.max(
    ...data.pipelineStages.map((s) => s.value),
    1
  );
  const totalLeadContacts = data.leadSources.reduce(
    (sum, s) => sum + s.contacts,
    0
  );

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Open Pipeline</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums text-zinc-50">
              {formatCurrency(data.openPipelineValue)}
            </span>
            <span className="rounded-md bg-orange-500/15 px-2 py-0.5 text-xs font-medium text-orange-300">
              CRM
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            Avg. deal size {formatCurrency(data.avgDealSize)}
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Closed Won (30d)</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums text-zinc-50">
              {formatCurrency(data.closedWonValue)}
            </span>
            <span className="text-xs font-medium text-emerald-400">
              {data.closedWonCount} deals
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">Mock CRM revenue data</p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">New Leads (30d)</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums text-zinc-50">
              {data.newLeads30d.toLocaleString()}
            </span>
            <span className="text-xs font-medium text-emerald-400">
              +{data.newLeadsDelta}%
            </span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">
            {data.totalContacts.toLocaleString()} total contacts
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-4">
          <p className="text-xs font-medium text-zinc-400">Email Open Rate</p>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-semibold tabular-nums text-zinc-50">
              {data.emailOpenRate}%
            </span>
            <span className="text-xs text-zinc-400">Campaigns</span>
          </div>
          <p className="mt-1 text-xs text-zinc-500">Last 30 days average</p>
        </div>
      </section>

      {/* Pipeline Stages + Lead Sources */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-100">
              Deal Pipeline by Stage
            </h2>
            <span className="text-xs text-zinc-400">Value &amp; Count</span>
          </div>
          <div className="space-y-3.5">
            {data.pipelineStages.map((item) => {
              const pct = Math.round((item.value / maxStageValue) * 100);
              return (
                <div key={item.stage} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-200">
                      {item.stage}
                    </span>
                    <span className="tabular-nums text-zinc-400">
                      {formatCurrency(item.value)} · {item.count} deals
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-zinc-100">
              Lead Sources (30d)
            </h2>
            <span className="text-xs text-zinc-400">Contacts &amp; Conv.</span>
          </div>
          <div className="space-y-3.5">
            {data.leadSources.map((src) => {
              const share = Math.round(
                (src.contacts / Math.max(totalLeadContacts, 1)) * 100
              );
              return (
                <div key={src.source} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-200">
                      {src.source}
                    </span>
                    <span className="tabular-nums text-zinc-400">
                      {src.contacts} ({share}%) · {src.conversionRate}% conv.
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                    <div
                      className={`h-full rounded-full ${src.color}`}
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Deals Table */}
      <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/60 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-100">Recent Deals</h2>
          <span className="text-xs text-zinc-400">Mock HubSpot CRM</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-400">
                <th className="pb-2.5 font-medium">Deal</th>
                <th className="pb-2.5 font-medium">Company</th>
                <th className="pb-2.5 font-medium">Stage</th>
                <th className="pb-2.5 font-medium">Owner</th>
                <th className="pb-2.5 text-right font-medium">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {data.recentDeals.map((deal) => (
                <tr key={deal.id} className="text-zinc-200">
                  <td className="py-3 font-medium">{deal.name}</td>
                  <td className="py-3 text-zinc-400">{deal.company}</td>
                  <td className="py-3">
                    <span
                      className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        deal.stage === "Closed Won"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-zinc-800 text-zinc-300"
                      }`}
                    >
                      {deal.stage}
                    </span>
                  </td>
                  <td className="py-3 text-zinc-400">{deal.owner}</td>
                  <td className="py-3 text-right font-medium tabular-nums">
                    {formatCurrency(deal.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
