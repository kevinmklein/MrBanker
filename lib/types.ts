export interface FormData {
  idea_description: string;
  one_liner: string;
  customer: string;
  revenue_model: string;
  competition: string;
  startup_cost: string;
  monthly_revenue_goal: string;
  time_to_profit: string;
  founder_advantage: string;
  biggest_risk: string;
}

export interface CategoryScores {
  market_size: number;
  revenue_model: number;
  financial_feasibility: number;
  competition: number;
  execution: number;
  differentiation: number;
  risk: number;
}

export interface EvaluationResult {
  overall_score: number;
  category_scores: CategoryScores;
  verdict: string;
  strengths: string[];
  concerns: string[];
  mr_banker_comment: string;
}
