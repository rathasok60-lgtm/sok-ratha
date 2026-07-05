import type {
  ConfidenceLevel,
  MarketContext,
  DecisionResult,
  AIReason,
} from "../types";

import { recommendation } from "./recommendation";
import { trendStrength } from "./trend";

export function makeDecision(
  data: MarketContext
): DecisionResult {
  let buy = 0;
  let sell = 0;

  const reasons: AIReason[] = [];

  function add(
    title: string,
    passed: boolean,
    weight: number
  ) {
    reasons.push({
      title,
      passed,
      weight,
    });

    if (passed) {
      buy += weight;
    } else {
      sell += weight;
    }
  }

  add("EMA20", data.ema20, 5);
  add("EMA50", data.ema50, 8);
  add("EMA200", data.ema200, 12);
  add("MACD", data.macdBullish, 10);
  add("SMC Trend", data.smcTrend, 15);
  add("BOS", data.bos, 10);
  add("CHOCH", data.choch, 6);
  add("Liquidity", data.liquidity, 5);
  add("Order Block", data.orderBlock, 8);
  add("FVG", data.fvg, 8);

  if (data.rsi > 60) {
    buy += 6;

    reasons.push({
      title: "Strong RSI",
      passed: true,
      weight: 6,
    });
  }

  if (data.rsi < 40) {
    sell += 6;

    reasons.push({
      title: "Weak RSI",
      passed: false,
      weight: 6,
    });
  }

  if (data.adx >= 25) {
    buy += 5;
    sell += 5;

    reasons.push({
      title: "Strong Trend",
      passed: true,
      weight: 5,
    });
  }

  const total = buy + sell;

  const buyProbability =
    total === 0 ? 50 : Math.round((buy / total) * 100);

  const sellProbability = 100 - buyProbability;

  let signal: "BUY" | "SELL" | "HOLD" = "HOLD";

  if (buyProbability >= 70) {
    signal = "BUY";
  } else if (sellProbability >= 70) {
    signal = "SELL";
  }

  const confidence =
    signal === "BUY"
      ? buyProbability
      : signal === "SELL"
      ? sellProbability
      : 50;

  const explanation = reasons
    .filter((r) => r.passed)
    .map((r) => r.title)
    .join(", ");

  let confidenceLevel: ConfidenceLevel = "LOW";

  if (confidence >= 90) {
    confidenceLevel = "VERY HIGH";
  } else if (confidence >= 80) {
    confidenceLevel = "HIGH";
  } else if (confidence >= 70) {
    confidenceLevel = "MEDIUM";
  } else {
    confidenceLevel = "LOW";
  }

  const trend = trendStrength(data.adx);

  const recommend = recommendation(
    confidence,
    signal
  );
  return {
    signal,
    confidence,
    confidenceLevel,
    buyProbability,
    sellProbability,
    buyScore: buy,
    sellScore: sell,
    reasons,
    recommendation: recommend,
    trend,
    explanation,
  };
}