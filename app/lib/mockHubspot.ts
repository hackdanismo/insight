export interface HubSpotDeal {
  id: string;
  name: string;
  company: string;
  stage:
    | "Appointment Scheduled"
    | "Qualified to Buy"
    | "Presentation Scheduled"
    | "Decision Maker Bought-In"
    | "Closed Won";
  amount: number;
  owner: string;
  closeDate: string;
}

export interface HubSpotPipelineStage {
  stage: string;
  count: number;
  value: number;
  color: string;
}

export interface HubSpotLeadSource {
  source: string;
  contacts: number;
  conversionRate: number;
  color: string;
}

export interface HubSpotSnapshot {
  totalContacts: number;
  newLeads30d: number;
  newLeadsDelta: number;
  openPipelineValue: number;
  closedWonValue: number;
  closedWonCount: number;
  avgDealSize: number;
  emailOpenRate: number;
  pipelineStages: HubSpotPipelineStage[];
  leadSources: HubSpotLeadSource[];
  recentDeals: HubSpotDeal[];
}

export function createHubSpotSnapshot(): HubSpotSnapshot {
  return {
    totalContacts: 14_820,
    newLeads30d: 642,
    newLeadsDelta: 18.6,
    openPipelineValue: 482_500,
    closedWonValue: 194_200,
    closedWonCount: 28,
    avgDealSize: 6_935,
    emailOpenRate: 41.8,
    pipelineStages: [
      {
        stage: "Appointment Scheduled",
        count: 34,
        value: 112_000,
        color: "bg-sky-500",
      },
      {
        stage: "Qualified to Buy",
        count: 26,
        value: 148_500,
        color: "bg-indigo-500",
      },
      {
        stage: "Presentation Scheduled",
        count: 18,
        value: 124_000,
        color: "bg-violet-500",
      },
      {
        stage: "Decision Maker Bought-In",
        count: 11,
        value: 98_000,
        color: "bg-amber-500",
      },
      {
        stage: "Closed Won",
        count: 28,
        value: 194_200,
        color: "bg-emerald-500",
      },
    ],
    leadSources: [
      {
        source: "Organic Search",
        contacts: 248,
        conversionRate: 4.8,
        color: "bg-blue-500",
      },
      {
        source: "Paid Social",
        contacts: 156,
        conversionRate: 3.4,
        color: "bg-violet-500",
      },
      {
        source: "Direct Traffic",
        contacts: 112,
        conversionRate: 5.2,
        color: "bg-emerald-500",
      },
      {
        source: "Email Marketing",
        contacts: 78,
        conversionRate: 6.9,
        color: "bg-amber-500",
      },
      {
        source: "Referrals",
        contacts: 48,
        conversionRate: 8.1,
        color: "bg-rose-500",
      },
    ],
    recentDeals: [
      {
        id: "HS-1042",
        name: "Enterprise Analytics Rollout",
        company: "Northstar Logistics",
        stage: "Closed Won",
        amount: 24_500,
        owner: "Maya Lin",
        closeDate: "2026-12-10",
      },
      {
        id: "HS-1041",
        name: "Annual Growth Suite",
        company: "Veloce Commerce",
        stage: "Decision Maker Bought-In",
        amount: 18_200,
        owner: "Jordan Patel",
        closeDate: "2026-12-18",
      },
      {
        id: "HS-1040",
        name: "Multi-Region Seat Expansion",
        company: "Kestrel Health",
        stage: "Presentation Scheduled",
        amount: 14_800,
        owner: "Maya Lin",
        closeDate: "2026-12-22",
      },
      {
        id: "HS-1039",
        name: "Marketing Attribution Add-on",
        company: "Brightleaf Media",
        stage: "Qualified to Buy",
        amount: 9_600,
        owner: "Samira Okafor",
        closeDate: "2026-12-29",
      },
      {
        id: "HS-1038",
        name: "Starter Team License",
        company: "Pinecone Studio",
        stage: "Closed Won",
        amount: 5_400,
        owner: "Jordan Patel",
        closeDate: "2026-12-08",
      },
    ],
  };
}
