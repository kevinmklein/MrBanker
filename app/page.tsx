"use client";

import { useState, useEffect } from "react";
import { EvaluationResult } from "@/lib/types";
import { SCORE_BANDS, CATEGORIES, LOADING_MSGS, getScoreBand, getScoreColor } from "@/lib/constants";

// ─── TYPES ────────────────────────────────────────────────────────────────────
interface FormValues {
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

const EMPTY_FORM: FormValues = {
  idea_description: "", one_liner: "", customer: "", revenue_model: "",
  competition: "", startup_cost: "", monthly_revenue_goal: "",
  time_to_profit: "", founder_advantage: "", biggest_risk: "",
};

// ─── SCORE DIAL ───────────────────────────────────────────────────────────────
function ScoreDial({ score }: { score: number }) {
  const size = 160, cx = 80, cy = 80, r = 62;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = getScoreColor(score);
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e8e3d8" strokeWidth="10" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transformOrigin: "center", transform: "rotate(-90deg)", transition: "stroke-dasharray 1.2s ease" }}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", fontWeight: 900, lineHeight: 1, color }}>{score}</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--mid)" }}>/ 100</span>
      </div>
    </div>
  );
}

// ─── LANDING ──────────────────────────────────────────────────────────────────
function Landing({ onStart }: { onStart: () => void }) {
  return (
    <div className="ledger-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ borderBottom: "2px solid var(--ink)", padding: "18px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Mr.<span style={{ color: "var(--gold)" }}>Banker</span>
        </div>
        <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--mid)", border: "1px solid var(--rule)", padding: "4px 10px" }}>
          Business Evaluation Engine
        </div>
      </header>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "80px 48px 60px" }}>
        <div style={{ width: 60, height: 3, background: "var(--gold)", marginBottom: 32 }} />
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(3rem, 7vw, 5.5rem)", fontWeight: 900, textAlign: "center", lineHeight: 1.0, letterSpacing: "-0.03em", maxWidth: 760 }}>
          Is your idea<br /><em style={{ fontStyle: "italic", color: "var(--gold)" }}>bankable?</em>
        </h1>
        <p style={{ fontFamily: "var(--sans)", fontSize: "1.05rem", color: "var(--mid)", textAlign: "center", maxWidth: 460, margin: "24px auto 0", fontWeight: 300, lineHeight: 1.7 }}>
          A pragmatic, AI-powered evaluation of your business idea. No flattery. No hype. Just the numbers.
        </p>
        <button
          onClick={onStart}
          style={{ marginTop: 48, background: "var(--ink)", color: "var(--paper)", fontFamily: "var(--mono)", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.14em", padding: "16px 40px", border: "2px solid var(--ink)", cursor: "pointer" }}
          onMouseEnter={e => { (e.target as HTMLElement).style.background = "var(--gold)"; (e.target as HTMLElement).style.borderColor = "var(--gold)"; (e.target as HTMLElement).style.color = "var(--ink)"; }}
          onMouseLeave={e => { (e.target as HTMLElement).style.background = "var(--ink)"; (e.target as HTMLElement).style.borderColor = "var(--ink)"; (e.target as HTMLElement).style.color = "var(--paper)"; }}
        >
          Evaluate Your Idea →
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", borderTop: "2px solid var(--ink)", borderBottom: "1px solid var(--rule)" }}>
        {SCORE_BANDS.map((b) => (
          <div key={b.range} style={{ padding: "14px 10px", textAlign: "center", borderRight: "1px solid var(--rule)" }}>
            <span style={{ display: "block", fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--mid)", marginBottom: 4 }}>{b.range}</span>
            <span style={{ fontFamily: "var(--serif)", fontSize: "0.72rem", fontWeight: 600, fontStyle: "italic" }}>{b.label}</span>
          </div>
        ))}
      </div>

      <footer style={{ borderTop: "1px solid var(--rule)", padding: "14px 48px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--rule)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Mr. Banker — AI Business Evaluator</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--rule)", textTransform: "uppercase", letterSpacing: "0.1em" }}>Results in under 3 minutes</span>
      </footer>
    </div>
  );
}

// ─── WIZARD STEPS ─────────────────────────────────────────────────────────────
const STEPS = [
  { id: "idea_description", num: "01", label: "Business Idea", question: "What is the business idea?", hint: "Describe the business in 2–3 sentences.", type: "textarea" },
  { id: "one_liner", num: "02", label: "One-Sentence Pitch", question: "Describe the idea in one sentence.", hint: "The clearer, the better.", type: "input" },
  { id: "customer", num: "03", label: "Target Customer", question: "Who is the customer?", hint: "Demographics, industry, or buyer type.", type: "textarea" },
  { id: "revenue_model", num: "04", label: "Revenue Model", question: "How does the business make money?", hint: "Describe pricing and the sales model.", type: "textarea" },
  { id: "competition", num: "05", label: "Competition", question: "Who already does something similar?", hint: "Name competitors or close alternatives.", type: "textarea" },
  { id: "financials", num: "06", label: "Financial Expectations", question: "What are the financial parameters?", hint: "Choose the closest estimates.", type: "financials" },
  { id: "founder_advantage", num: "07", label: "Founder Advantage", question: "Why are you the person to build this?", hint: "Experience, network, or unfair advantage.", type: "textarea" },
  { id: "biggest_risk", num: "08", label: "Biggest Risk", question: "What is the biggest risk to this business?", hint: "Be honest. Mr. Banker appreciates candor.", type: "textarea" },
];

const inputStyle: React.CSSProperties = { width: "100%", fontFamily: "var(--sans)", fontSize: "1rem", padding: "14px 16px", border: "2px solid var(--rule)", background: "white", color: "var(--ink)", outline: "none" };
const textareaStyle: React.CSSProperties = { ...inputStyle, minHeight: 120, resize: "vertical" as const };
const selectStyle: React.CSSProperties = { ...inputStyle, cursor: "pointer", appearance: "none" as const, backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%230d0d0d' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" };

function Wizard({ onSubmit }: { onSubmit: (data: FormValues) => void }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const current = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  const isValid = () => {
    if (current.id === "financials") return !!(values.startup_cost && values.monthly_revenue_goal && values.time_to_profit);
    return (values[current.id as keyof FormValues] || "").trim().length > 5;
  };

  const set = (key: keyof FormValues, val: string) => setValues(v => ({ ...v, [key]: val }));

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else onSubmit(values);
  };

  return (
    <div className="ledger-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header style={{ borderBottom: "2px solid var(--ink)", padding: "16px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 700 }}>Mr.<span style={{ color: "var(--gold)" }}>Banker</span></div>
        <div style={{ flex: 1, margin: "0 40px" }}>
          <div style={{ height: 3, background: "var(--rule)", position: "relative" }}>
            <div style={{ height: "100%", background: "var(--gold)", width: `${progress}%`, transition: "width 0.4s ease" }} />
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--mid)", textAlign: "right", marginTop: 5 }}>
            Step {step + 1} of {STEPS.length}
          </div>
        </div>
      </header>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "60px 48px" }}>
        <div style={{ width: "100%", maxWidth: 620 }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: 16 }}>
            Question {current.num} — {current.label}
          </div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.4rem, 3vw, 2rem)", fontWeight: 700, marginBottom: 8, lineHeight: 1.2 }}>
            {current.question}
          </h2>
          <p style={{ fontFamily: "var(--sans)", fontSize: "0.85rem", color: "var(--mid)", marginBottom: 28, fontWeight: 300 }}>
            {current.hint}
          </p>

          {current.type === "textarea" && (
            <textarea style={textareaStyle} value={values[current.id as keyof FormValues]}
              onChange={e => set(current.id as keyof FormValues, e.target.value)}
              placeholder="Type your answer here…" autoFocus
              onFocus={e => (e.target.style.borderColor = "var(--ink)")}
              onBlur={e => (e.target.style.borderColor = "var(--rule)")} />
          )}

          {current.type === "input" && (
            <input style={inputStyle} value={values[current.id as keyof FormValues]}
              onChange={e => set(current.id as keyof FormValues, e.target.value)}
              placeholder="One clear sentence…" autoFocus
              onFocus={e => (e.target.style.borderColor = "var(--ink)")}
              onBlur={e => (e.target.style.borderColor = "var(--rule)")} />
          )}

          {current.type === "financials" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { key: "startup_cost", label: "Startup Cost Estimate", opts: [["<$5k", "Less than $5,000"], ["$5k–$25k", "$5,000 – $25,000"], ["$25k–$100k", "$25,000 – $100,000"], ["$100k+", "$100,000+"]] },
                { key: "monthly_revenue_goal", label: "Monthly Revenue Goal", opts: [["<$5k", "Less than $5,000/mo"], ["$5k–$20k", "$5,000 – $20,000/mo"], ["$20k–$100k", "$20,000 – $100,000/mo"], ["$100k+", "$100,000+/mo"]] },
                { key: "time_to_profit", label: "Time to Profit", opts: [["<6 months", "Less than 6 months"], ["6–12 months", "6 – 12 months"], ["1–2 years", "1 – 2 years"], ["2+ years", "2+ years"]] },
              ].map(({ key, label, opts }) => (
                <div key={key}>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--mid)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 6 }}>{label}</div>
                  <select style={selectStyle} value={values[key as keyof FormValues]}
                    onChange={e => set(key as keyof FormValues, e.target.value)}>
                    <option value="">Select…</option>
                    {opts.map(([val, text]) => <option key={val} value={val}>{text}</option>)}
                  </select>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 36 }}>
            {step > 0 ? (
              <button onClick={() => setStep(s => s - 1)}
                style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--mid)", background: "none", border: "1px solid var(--rule)", padding: "12px 20px", cursor: "pointer" }}>
                ← Back
              </button>
            ) : <span />}
            <button onClick={handleNext} disabled={!isValid()}
              style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", background: "var(--ink)", color: "var(--paper)", border: "2px solid var(--ink)", padding: "14px 36px", cursor: isValid() ? "pointer" : "not-allowed", opacity: isValid() ? 1 : 0.3 }}>
              {step < STEPS.length - 1 ? "Next →" : "Submit for Evaluation →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── LOADING ──────────────────────────────────────────────────────────────────
function LoadingScreen() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % LOADING_MSGS.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="ledger-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 48 }}>
      <div style={{ fontSize: "2.8rem", marginBottom: 24 }}>📊</div>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", fontWeight: 700, marginBottom: 8, textAlign: "center" }}>Mr. Banker is reviewing your file…</h2>
      <p style={{ fontFamily: "var(--mono)", fontSize: "0.75rem", color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.1em", textAlign: "center", minHeight: 20 }}>
        {LOADING_MSGS[idx]}
      </p>
      <div style={{ width: 280, height: 3, background: "var(--rule)", margin: "32px auto 0", overflow: "hidden" }}>
        <div style={{ height: "100%", background: "var(--gold)", animation: "loadBar 2.5s ease-in-out infinite" }} />
      </div>
      <style>{`@keyframes loadBar { 0%{width:0%} 50%{width:75%} 100%{width:100%} }`}</style>
    </div>
  );
}

// ─── SHARE MODAL ──────────────────────────────────────────────────────────────
function ShareModal({ result, formData, onClose }: { result: EvaluationResult; formData: FormValues; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const shareText = `I tested my startup idea with Mr. Banker.\n\nScore: ${result.overall_score} / 100\n${getScoreBand(result.overall_score)}\n\n"${result.mr_banker_comment}"\n\nTry yours: mrbanker.ai`;
  const ogUrl = `/api/og?score=${result.overall_score}&idea=${encodeURIComponent(formData.one_liner.slice(0, 80))}&comment=${encodeURIComponent(result.mr_banker_comment.slice(0, 100))}`;

  const copy = () => navigator.clipboard.writeText(shareText).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.65)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: 24 }}>
      <div onClick={e => e.stopPropagation()} className="ledger-bg" style={{ background: "var(--paper)", border: "2px solid var(--ink)", padding: "40px", maxWidth: 500, width: "100%" }}>
        <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 700, marginBottom: 20 }}>Share Your Score</h3>

        {/* Preview card */}
        <div style={{ background: "var(--ink)", padding: 28, marginBottom: 20 }}>
          <div style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--rule)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 6 }}>Mr. Banker Score</div>
          <div style={{ fontFamily: "var(--serif)", fontSize: "3.5rem", fontWeight: 900, color: "var(--gold)", lineHeight: 1 }}>
            {result.overall_score}<span style={{ fontSize: "1.2rem", color: "#666" }}>/100</span>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "#b8912a", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 8 }}>
            {getScoreBand(result.overall_score)}
          </div>
          <div style={{ fontFamily: "var(--sans)", fontSize: "0.85rem", color: "#ccc", marginTop: 12, fontStyle: "italic", lineHeight: 1.5 }}>
            "{result.mr_banker_comment}"
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: "0.6rem", color: "var(--gold)", marginTop: 16, opacity: 0.7 }}>mrbanker.ai</div>
        </div>

        {/* Share text */}
        <textarea readOnly value={shareText} style={{ width: "100%", padding: 12, border: "1px solid var(--rule)", background: "white", fontFamily: "var(--mono)", fontSize: "0.72rem", color: "var(--ink)", height: 110, resize: "none", outline: "none", marginBottom: 14 }} />

        {/* OG image preview link */}
        <div style={{ marginBottom: 16, fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--mid)" }}>
          Social preview image: <a href={ogUrl} target="_blank" rel="noopener" style={{ color: "var(--gold)" }}>Preview OG card →</a>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={copy} style={{ flex: 1, fontFamily: "var(--mono)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", padding: 12, cursor: "pointer", background: "var(--ink)", color: "var(--paper)", border: "2px solid var(--ink)" }}>
            {copied ? "Copied!" : "Copy to Clipboard"}
          </button>
          <button onClick={onClose} style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", padding: "12px 20px", cursor: "pointer", background: "none", color: "var(--mid)", border: "2px solid var(--rule)" }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── REPORT ───────────────────────────────────────────────────────────────────
function Report({ result, formData, onRestart }: { result: EvaluationResult; formData: FormValues; onRestart: () => void }) {
  const [showShare, setShowShare] = useState(false);
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  const btnBase: React.CSSProperties = { fontFamily: "var(--mono)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", padding: "13px 24px", cursor: "pointer", border: "2px solid var(--ink)", background: "none", color: "var(--ink)" };

  return (
    <div className="ledger-bg" style={{ minHeight: "100vh" }}>
      <header style={{ borderBottom: "2px solid var(--ink)", padding: "18px 48px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 700 }}>Mr.<span style={{ color: "var(--gold)" }}>Banker</span> Evaluation</div>
        <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", color: "var(--mid)" }}>{today}</div>
      </header>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "60px 48px" }}>
        <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--mid)", marginBottom: 8 }}>Mr. Banker Evaluation Report</div>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700, lineHeight: 1.2, marginBottom: 40, borderBottom: "1px solid var(--rule)", paddingBottom: 24 }}>
          "{formData.one_liner}"
        </h1>

        {/* Dial + meta */}
        <div style={{ display: "flex", alignItems: "center", gap: 48, marginBottom: 48, paddingBottom: 48, borderBottom: "1px solid var(--rule)", flexWrap: "wrap" }}>
          <ScoreDial score={result.overall_score} />
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--gold)", marginBottom: 8 }}>{getScoreBand(result.overall_score)}</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "1.25rem", fontWeight: 600, marginBottom: 16, lineHeight: 1.3 }}>{result.verdict}</div>
            <div style={{ fontFamily: "var(--sans)", fontSize: "0.9rem", color: "var(--mid)", borderLeft: "3px solid var(--gold)", paddingLeft: 16, fontStyle: "italic", lineHeight: 1.6 }}>
              "{result.mr_banker_comment}"
            </div>
          </div>
        </div>

        {/* Category bars */}
        <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--mid)", marginBottom: 16, paddingBottom: 8, borderBottom: "1px solid var(--rule)" }}>Category Breakdown</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 48 }}>
          {CATEGORIES.map(cat => {
            const score = (result.category_scores as unknown as Record<string, number>)[cat.key] ?? 0;
            const pct = (score / cat.max) * 100;
            return (
              <div key={cat.key} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ fontFamily: "var(--sans)", fontSize: "0.82rem", fontWeight: 500, minWidth: 200 }}>{cat.label}</span>
                <div style={{ flex: 1, height: 6, background: "var(--cream)" }}>
                  <div style={{ height: "100%", background: "var(--ink)", width: `${pct}%`, transition: "width 1s ease" }} />
                </div>
                <span style={{ fontFamily: "var(--mono)", fontSize: "0.7rem", color: "var(--mid)", minWidth: 50, textAlign: "right" }}>{score} / {cat.max}</span>
              </div>
            );
          })}
        </div>

        {/* Strengths & Concerns */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 48 }}>
          {[
            { title: "✓ Strengths", items: result.strengths, accentColor: "var(--green)", textColor: "var(--green)" },
            { title: "! Concerns", items: result.concerns, accentColor: "var(--red)", textColor: "var(--red)" },
          ].map(({ title, items, accentColor, textColor }) => (
            <div key={title} style={{ padding: 20, border: "1px solid var(--rule)", borderTop: `3px solid ${accentColor}` }}>
              <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.12em", color: textColor, marginBottom: 12 }}>{title}</div>
              <ul style={{ listStyle: "none" }}>
                {items.map((item, i) => (
                  <li key={i} style={{ fontFamily: "var(--sans)", fontSize: "0.85rem", padding: "5px 0", borderBottom: "1px solid var(--cream)", display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: textColor, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{title.startsWith("✓") ? "✓" : "!"}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Verdict */}
        <div style={{ fontFamily: "var(--mono)", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--mid)", marginBottom: 16, paddingBottom: 8, borderBottom: "1px solid var(--rule)" }}>Mr. Banker&apos;s Verdict</div>
        <div style={{ background: "var(--cream)", padding: 28, border: "1px solid var(--rule)", marginBottom: 40 }}>
          <p style={{ fontFamily: "var(--sans)", fontSize: "0.95rem", lineHeight: 1.7 }}>{result.verdict}</p>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <button onClick={() => setShowShare(true)} style={{ ...btnBase, background: "var(--ink)", color: "var(--paper)" }}>Share Result ↗</button>
          <button onClick={onRestart} style={btnBase}>Evaluate Another Idea</button>
        </div>
      </div>

      {showShare && <ShareModal result={result} formData={formData} onClose={() => setShowShare(false)} />}
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
type Screen = "landing" | "wizard" | "loading" | "report" | "error";

export default function MrBanker() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [formData, setFormData] = useState<FormValues | null>(null);
  const [error, setError] = useState("");

  const handleSubmit = async (data: FormValues) => {
    setFormData(data);
    setScreen("loading");
    setError("");
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setResult(json);
      setScreen("report");
    } catch (e) {
      setError((e as Error).message || "Evaluation failed.");
      setScreen("error");
    }
  };

  const restart = () => { setScreen("landing"); setResult(null); setFormData(null); setError(""); };

  return (
    <>
      {screen === "landing" && <Landing onStart={() => setScreen("wizard")} />}
      {screen === "wizard" && <Wizard onSubmit={handleSubmit} />}
      {screen === "loading" && <LoadingScreen />}
      {screen === "report" && result && formData && <Report result={result} formData={formData} onRestart={restart} />}
      {screen === "error" && (
        <div className="ledger-bg" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
          <div>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", marginBottom: 12 }}>Something went wrong</h2>
            <div style={{ background: "#fff5f5", border: "1px solid var(--red)", padding: "16px 20px", fontFamily: "var(--sans)", fontSize: "0.85rem", color: "var(--red)" }}>{error}</div>
            <button onClick={restart} style={{ marginTop: 24, fontFamily: "var(--mono)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.12em", background: "var(--ink)", color: "var(--paper)", border: "2px solid var(--ink)", padding: "14px 36px", cursor: "pointer" }}>Try Again</button>
          </div>
        </div>
      )}
    </>
  );
}
