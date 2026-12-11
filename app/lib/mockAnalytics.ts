export interface TimeSeriesPoint {
  timestamp: string;
  activeUsers: number;
  pageviews: number;
}

export interface ActivePage {
  path: string;
  title: string;
  activeUsers: number;
}

export interface TrafficSource {
  source: string;
  medium: string;
  users: number;
  color: string;
}

export interface CountryMetric {
  country: string;
  code: string;
  users: number;
}

export interface DeviceBreakdown {
  desktop: number;
  mobile: number;
  tablet: number;
}

export interface AnalyticsSnapshot {
  activeUsers: number;
  activeUsersDelta: number;
  pageviewsPerMin: number;
  totalPageviewsWindow: number;
  avgEngagementSeconds: number;
  conversionsLast30Min: number;
  devices: DeviceBreakdown;
  series: TimeSeriesPoint[];
  topPages: ActivePage[];
  trafficSources: TrafficSource[];
  topCountries: CountryMetric[];
}

function formatTimeLabel(date: Date): string {
  return date.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

/**
 * Generates a deterministic initial 30-point time series ending at a fixed reference
 * so server and client render identically before live ticks begin.
 */
export function createInitialSnapshot(): AnalyticsSnapshot {
  const baseTime = new Date("2026-12-11T18:45:00Z").getTime();
  const baseUsers = [
    124, 128, 131, 126, 134, 139, 142, 137, 145, 151,
    148, 156, 162, 159, 164, 171, 168, 175, 182, 178,
    184, 191, 187, 195, 202, 198, 206, 211, 208, 214,
  ];

  const series: TimeSeriesPoint[] = baseUsers.map((users, idx) => {
    const t = new Date(baseTime - (baseUsers.length - 1 - idx) * 10_000);
    return {
      timestamp: formatTimeLabel(t),
      activeUsers: users,
      pageviews: Math.round(users * 1.45 + ((idx * 7) % 19)),
    };
  });

  const latest = series[series.length - 1];

  return {
    activeUsers: latest.activeUsers,
    activeUsersDelta: 12.4,
    pageviewsPerMin: latest.pageviews,
    totalPageviewsWindow: series.reduce((sum, p) => sum + p.pageviews, 0),
    avgEngagementSeconds: 164,
    conversionsLast30Min: 47,
    devices: {
      desktop: 58,
      mobile: 35,
      tablet: 7,
    },
    series,
    topPages: [
      { path: "/", title: "Home — Insight", activeUsers: 68 },
      { path: "/pricing", title: "Pricing & Plans", activeUsers: 44 },
      { path: "/docs/getting-started", title: "Getting Started", activeUsers: 37 },
      { path: "/blog/realtime-analytics", title: "Real-Time Analytics Guide", activeUsers: 29 },
      { path: "/signup", title: "Create Account", activeUsers: 21 },
    ],
    trafficSources: [
      { source: "Google", medium: "organic", users: 92, color: "#3b82f6" },
      { source: "Direct", medium: "(none)", users: 58, color: "#10b981" },
      { source: "GitHub", medium: "referral", users: 34, color: "#a855f7" },
      { source: "X / Twitter", medium: "social", users: 19, color: "#f59e0b" },
      { source: "Newsletter", medium: "email", users: 11, color: "#ec4899" },
    ],
    topCountries: [
      { country: "United States", code: "US", users: 84 },
      { country: "United Kingdom", code: "GB", users: 39 },
      { country: "Germany", code: "DE", users: 28 },
      { country: "Canada", code: "CA", users: 22 },
      { country: "Japan", code: "JP", users: 16 },
    ],
  };
}

/**
 * Produces the next real-time snapshot by appending a new time-series point
 * and gently perturbing active pages, sources, and countries.
 */
export function generateNextSnapshot(prev: AnalyticsSnapshot): AnalyticsSnapshot {
  const lastPoint = prev.series[prev.series.length - 1];
  const userDelta = Math.round((Math.random() - 0.46) * 14);
  const nextUsers = Math.max(80, Math.min(340, lastPoint.activeUsers + userDelta));
  const nextPageviews = Math.max(
    100,
    Math.round(nextUsers * (1.35 + Math.random() * 0.25))
  );

  const nextPoint: TimeSeriesPoint = {
    timestamp: formatTimeLabel(new Date()),
    activeUsers: nextUsers,
    pageviews: nextPageviews,
  };

  const nextSeries = [...prev.series.slice(1), nextPoint];
  const firstUsers = nextSeries[0].activeUsers;
  const pctDelta = Number((((nextUsers - firstUsers) / firstUsers) * 100).toFixed(1));

  const topPages = prev.topPages.map((page, idx) => {
    const jitter = Math.round((Math.random() - 0.48) * (idx === 0 ? 6 : 4));
    return {
      ...page,
      activeUsers: Math.max(5, page.activeUsers + jitter),
    };
  });

  const conversionsBump = Math.random() > 0.72 ? 1 : 0;

  return {
    ...prev,
    activeUsers: nextUsers,
    activeUsersDelta: pctDelta,
    pageviewsPerMin: nextPageviews,
    totalPageviewsWindow: nextSeries.reduce((sum, p) => sum + p.pageviews, 0),
    avgEngagementSeconds: Math.max(
      95,
      Math.min(240, prev.avgEngagementSeconds + Math.round((Math.random() - 0.5) * 4))
    ),
    conversionsLast30Min: prev.conversionsLast30Min + conversionsBump,
    series: nextSeries,
    topPages,
  };
}
