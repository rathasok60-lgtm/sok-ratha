export interface AIInput {
  ema20: boolean;
  ema50: boolean;
  ema200: boolean;

  macdBullish: boolean;
  rsi: number;
  adxTrend: boolean;

  smcTrend: boolean;
  bos: boolean;
  choch: boolean;
  liquidity: boolean;
  orderBlock: boolean;
  fvg: boolean;
}

export interface AIScoreResult {
  signal: "BUY" | "SELL" | "HOLD";

  confidence: number;

  buyProbability: number;
  sellProbability: number;

  buyScore: number;
  sellScore: number;

  aiScore: number;

  recommendation: string;

  reasons: string[];
}

export function calculateAIScore(
  data: AIInput
): AIScoreResult {

  let buy = 0;
  let sell = 0;

  const reasons: string[] = [];

  // EMA
  if (data.ema20) {
    buy += 5;
    reasons.push("EMA20 Bullish");
  } else {
    sell += 5;
  }

  if (data.ema50) {
    buy += 8;
    reasons.push("EMA50 Bullish");
  } else {
    sell += 8;
  }

  if (data.ema200) {
    buy += 12;
    reasons.push("EMA200 Bullish");
  } else {
    sell += 12;
  }

  // MACD
  if (data.macdBullish) {
    buy += 10;
    reasons.push("MACD Bullish");
  } else {
    sell += 10;
  }

  // RSI
  if (data.rsi > 60) {
    buy += 8;
    reasons.push("Strong RSI");
  }

  if (data.rsi < 40) {
    sell += 8;
  }

  // ADX
  if (data.adxTrend) {
    buy += 5;
    sell += 5;
    reasons.push("Strong Trend");
  }

  // SMC
  if (data.smcTrend) {
    buy += 15;
    reasons.push("Bullish Structure");
  } else {
    sell += 15;
  }

  if (data.bos) {
    buy += 10;
    reasons.push("BOS");
  }

  if (data.choch) {
    buy += 6;
    reasons.push("CHOCH");
  }

  if (data.liquidity) {
    buy += 5;
    reasons.push("Liquidity Sweep");
  }

  if (data.orderBlock) {
    buy += 8;
    reasons.push("Order Block");
  }

  if (data.fvg) {
    buy += 8;
    reasons.push("Fair Value Gap");
  }

  const total = buy + sell;

  const buyProbability = Math.round((buy / total) * 100);
  const sellProbability = 100 - buyProbability;

  let signal: "BUY" | "SELL" | "HOLD" = "HOLD";

  if (buyProbability >= 70) signal = "BUY";

  if (sellProbability >= 70) signal = "SELL";

  const confidence =
    signal === "BUY"
      ? buyProbability
      : signal === "SELL"
      ? sellProbability
      : 50;

  return {
    signal,

    confidence,

    buyProbability,
    sellProbability,

    buyScore: buy,
    sellScore: sell,

    aiScore: confidence,

    recommendation:
      signal === "BUY"
        ? "Strong Buy"
        : signal === "SELL"
        ? "Strong Sell"
        : "Wait",

    reasons,
  };
}