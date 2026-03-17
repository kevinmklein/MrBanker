import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

function getScoreBand(score: number): string {
  if (score <= 10) return "Lottery Ticket";
  if (score <= 30) return "High-Risk Speculation";
  if (score <= 50) return "Needs Significant Development";
  if (score <= 70) return "Viable with Execution Risk";
  if (score <= 85) return "Strong Opportunity";
  if (score <= 95) return "Near-Certain Success";
  return "FDIC Territory";
}

function getScoreColor(score: number): string {
  if (score < 31) return "#c0392b";
  if (score < 51) return "#e67e22";
  if (score < 71) return "#d4a843";
  if (score < 86) return "#1a7a4a";
  return "#0d7a3e";
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const score = parseInt(searchParams.get("score") || "0", 10);
  const oneLiner = searchParams.get("idea") || "A business idea";
  const comment = searchParams.get("comment") || "";

  const band = getScoreBand(score);
  const color = getScoreColor(score);

  // Arc path for score ring
  const SIZE = 160;
  const cx = SIZE / 2, cy = SIZE / 2, r = 60;
  const pct = score / 100;
  const angle = pct * 360;
  const rad = (angle - 90) * (Math.PI / 180);
  const x = cx + r * Math.cos(rad);
  const y = cy + r * Math.sin(rad);
  const largeArc = angle > 180 ? 1 : 0;
  const arcPath = `M ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${x} ${y}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          backgroundColor: "#f5f0e8",
          display: "flex",
          flexDirection: "column",
          fontFamily: "serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ruled lines background */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 27px, rgba(0,0,0,0.04) 27px, rgba(0,0,0,0.04) 28px)",
          display: "flex",
        }} />

        {/* Gold accent bar top */}
        <div style={{ height: "6px", backgroundColor: "#b8912a", display: "flex" }} />

        {/* Header */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "24px 64px", borderBottom: "2px solid #0d0d0d",
        }}>
          <div style={{ fontSize: "28px", fontWeight: 900, color: "#0d0d0d", display: "flex" }}>
            Mr.<span style={{ color: "#b8912a" }}>Banker</span>
          </div>
          <div style={{
            fontSize: "11px", fontFamily: "monospace", color: "#5c5c5c",
            textTransform: "uppercase", letterSpacing: "0.14em",
            border: "1px solid #c8c0b0", padding: "5px 12px", display: "flex",
          }}>
            Business Evaluation Report
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, display: "flex", alignItems: "stretch", padding: "0" }}>
          {/* Left: Score */}
          <div style={{
            width: "360px", display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            borderRight: "1px solid #c8c0b0", padding: "40px",
          }}>
            {/* SVG dial */}
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e8e3d8" strokeWidth="10" />
              {score > 0 && (
                <path d={arcPath} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
              )}
            </svg>
            <div style={{ marginTop: "-140px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: "56px", fontWeight: 900, color: color, lineHeight: 1, display: "flex" }}>
                {score}
              </span>
              <span style={{ fontSize: "14px", fontFamily: "monospace", color: "#5c5c5c", display: "flex" }}>
                / 100
              </span>
            </div>
            <div style={{ marginTop: "24px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                fontSize: "11px", fontFamily: "monospace", color: "#b8912a",
                textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "6px", display: "flex",
              }}>
                {band}
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div style={{ flex: 1, padding: "48px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{
                fontSize: "11px", fontFamily: "monospace", color: "#5c5c5c",
                textTransform: "uppercase", letterSpacing: "0.14em", marginBottom: "12px", display: "flex",
              }}>
                Evaluated Idea
              </div>
              <div style={{
                fontSize: "28px", fontWeight: 700, color: "#0d0d0d",
                lineHeight: 1.25, maxWidth: "640px", display: "flex", flexWrap: "wrap",
              }}>
                "{oneLiner}"
              </div>
            </div>

            {comment && (
              <div style={{
                borderLeft: "4px solid #b8912a", paddingLeft: "20px",
                display: "flex", flexDirection: "column",
              }}>
                <div style={{
                  fontSize: "11px", fontFamily: "monospace", color: "#5c5c5c",
                  textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "8px", display: "flex",
                }}>
                  Mr. Banker Says
                </div>
                <div style={{ fontSize: "18px", color: "#0d0d0d", fontStyle: "italic", display: "flex", flexWrap: "wrap" }}>
                  "{comment}"
                </div>
              </div>
            )}

            <div style={{
              fontSize: "11px", fontFamily: "monospace", color: "#c8c0b0",
              textTransform: "uppercase", letterSpacing: "0.12em", display: "flex",
            }}>
              mrbanker.ai — Evaluate your idea in under 3 minutes
            </div>
          </div>
        </div>

        {/* Gold accent bar bottom */}
        <div style={{ height: "4px", backgroundColor: "#b8912a", display: "flex" }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
