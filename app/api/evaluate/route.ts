import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { FormData } from "@/lib/types";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const formData: FormData = await req.json();

    const prompt = `You are Mr. Banker — a disciplined, analytical, slightly skeptical financial analyst evaluating a business idea. Be rigorous. High scores (85+) should be rare and only for genuinely exceptional ideas with proven market demand, clear revenue model, and strong execution evidence.

Business Idea: ${formData.idea_description}
One-Liner: ${formData.one_liner}
Target Customer: ${formData.customer}
Revenue Model: ${formData.revenue_model}
Competition: ${formData.competition}
Startup Cost: ${formData.startup_cost}
Monthly Revenue Goal: ${formData.monthly_revenue_goal}
Time to Profit: ${formData.time_to_profit}
Founder Advantage: ${formData.founder_advantage}
Biggest Risk: ${formData.biggest_risk}

Score using this weighted rubric:
- market_size: out of 20 (Market Size & Demand)
- revenue_model: out of 20 (Revenue Model Viability)  
- financial_feasibility: out of 15 (do the startup costs and revenue goals make sense together?)
- competition: out of 15 (Competitive Landscape — lower score if crowded/commoditized)
- execution: out of 15 (Execution Feasibility given founder background)
- differentiation: out of 10 (Innovation/Differentiation from competition)
- risk: out of 5 (Risk Profile — higher score = lower/well-managed risk)

The overall_score must equal the sum of all category scores.

Tone for mr_banker_comment: dry, pragmatic, occasionally blunt. Examples:
- Low (1-30): "Mr. Banker suggests keeping your day job."
- Mid (31-70): "This opportunity could work with disciplined execution."  
- High (71-85): "If the market assumptions hold, this is a compelling opportunity."
- Very high (86+): "Rare. Mr. Banker is cautiously impressed."

Return ONLY valid JSON. No markdown, no preamble:
{
  "overall_score": <integer 1-100, must equal sum of category scores>,
  "category_scores": {
    "market_size": <0-20>,
    "revenue_model": <0-20>,
    "financial_feasibility": <0-15>,
    "competition": <0-15>,
    "execution": <0-15>,
    "differentiation": <0-10>,
    "risk": <0-5>
  },
  "verdict": "<one clear sentence summarizing viability>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "concerns": ["<concern 1>", "<concern 2>", "<concern 3>"],
  "mr_banker_comment": "<dry one-liner in Mr. Banker's voice>"
}`;

    const message = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { type: "text"; text: string }).text)
      .join("");

    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    return NextResponse.json(result);
  } catch (err) {
    console.error("Evaluation error:", err);
    return NextResponse.json(
      { error: "Evaluation failed. Please try again." },
      { status: 500 }
    );
  }
}
