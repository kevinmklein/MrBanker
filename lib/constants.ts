export const SCORE_BANDS = [
  { range: "1–10",   label: "Lottery Ticket" },
  { range: "11–30",  label: "High-Risk Speculation" },
  { range: "31–50",  label: "Needs Development" },
  { range: "51–70",  label: "Viable with Risk" },
  { range: "71–85",  label: "Strong Opportunity" },
  { range: "86–95",  label: "Near-Certain Success" },
  { range: "96–100", label: "FDIC Territory" },
];

export const CATEGORIES = [
  { key: "market_size",           label: "Market Size & Demand",       max: 20 },
  { key: "revenue_model",         label: "Revenue Model",               max: 20 },
  { key: "financial_feasibility", label: "Financial Feasibility",       max: 15 },
  { key: "competition",           label: "Competitive Landscape",       max: 15 },
  { key: "execution",             label: "Execution Feasibility",       max: 15 },
  { key: "differentiation",       label: "Innovation / Differentiation",max: 10 },
  { key: "risk",                  label: "Risk Profile",                max: 5  },
];

export const LOADING_MSGS = [
  "Reviewing market demand…",
  "Evaluating revenue model…",
  "Assessing financial feasibility…",
  "Analyzing competitive landscape…",
  "Stress-testing your assumptions…",
  "Consulting the ledger…",
  "Running the numbers…",
  "Preparing your verdict…",
];

export function getScoreBand(score: number): string {
  if (score <= 10) return "Lottery Ticket";
  if (score <= 30) return "High-Risk Speculation";
  if (score <= 50) return "Needs Significant Development";
  if (score <= 70) return "Viable with Execution Risk";
  if (score <= 85) return "Strong Opportunity";
  if (score <= 95) return "Near-Certain Success";
  return "FDIC Territory";
}

export function getScoreColor(score: number): string {
  if (score < 31) return "#c0392b";
  if (score < 51) return "#e67e22";
  if (score < 71) return "#b8912a";
  if (score < 86) return "#1a7a4a";
  return "#0d7a3e";
}
