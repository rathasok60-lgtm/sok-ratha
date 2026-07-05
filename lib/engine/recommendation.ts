export function recommendation(
  confidence: number,
  signal: "BUY" | "SELL" | "HOLD"
) {
  if (signal === "BUY") {
    if (confidence >= 90) return "VERY STRONG BUY";
    if (confidence >= 80) return "STRONG BUY";
    if (confidence >= 70) return "BUY";
  }

  if (signal === "SELL") {
    if (confidence >= 90) return "VERY STRONG SELL";
    if (confidence >= 80) return "STRONG SELL";
    if (confidence >= 70) return "SELL";
  }

  return "WAIT";
}