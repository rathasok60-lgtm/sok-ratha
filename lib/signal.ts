import { SMA, EMA, RSI, MACD } from "technicalindicators";

export async function getSignal() {
  const res = await fetch(
    `https://api.twelvedata.com/time_series?symbol=XAU/USD&interval=15min&outputsize=250&apikey=${process.env.NEXT_PUBLIC_TWELVE_DATA_API_KEY}`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  if (!data.values) {
    return {
      signal: "NO DATA",
      color: "text-gray-400",
      confidence: 0,
      aiScore: 0,
      recommendation: "No Recommendation",
      entry: "-",
      stopLoss: "-",
      tp1: "-",
      tp2: "-",
      tp3: "-",
      indicators: {
        rsi: 0,
        macd: 0,
        ema20: 0,
        ema50: 0,
        ema200: 0,
        atr: 0,
        adx: 0,
        trend: "NONE",
        buyScore: 0,
        sellScore: 0,
      },
      smc: {
        trend: "NONE",
        bos: false,
        choch: false,
        liquiditySweep: false,
        orderBlock: false,
        fvg: false,
      },
    };
  }

  const closes = data.values
    .map((v: any) => Number(v.close))
    .reverse();

  const ema20 = EMA.calculate({
    period: 20,
    values: closes,
  }).at(-1)!;

  const ema50 = EMA.calculate({
    period: 50,
    values: closes,
  }).at(-1)!;

  const ema200 = EMA.calculate({
    period: 200,
    values: closes,
  }).at(-1)!;

  const rsi = RSI.calculate({
    period: 14,
    values: closes,
  }).at(-1)!;

  const macd =
    MACD.calculate({
      values: closes,
      fastPeriod: 12,
      slowPeriod: 26,
      signalPeriod: 9,
      SimpleMAOscillator: false,
      SimpleMASignal: false,
    }).at(-1)!;

  let buy = 0;
  let sell = 0;

  if (ema20 > ema50) buy += 20;
  else sell += 20;

  if (ema50 > ema200) buy += 25;
  else sell += 25;

  if (rsi > 55) buy += 15;
  else if (rsi < 45) sell += 15;
if ((macd?.MACD ?? 0) > (macd?.signal ?? 0)) {
  buy += 20;
} else {
  sell += 20;
}
  const signal =
    buy > sell ? "BUY" :
    sell > buy ? "SELL" :
    "HOLD";

  const confidence = Math.max(buy, sell);

  return {
    signal,
    color:
      signal === "BUY"
        ? "text-green-400"
        : signal === "SELL"
        ? "text-red-400"
        : "text-yellow-400",

    confidence,

    aiScore: confidence,

    recommendation:
      signal === "BUY"
        ? "Long"
        : signal === "SELL"
        ? "Short"
        : "Wait",

    entry: closes.at(-1)?.toFixed(2),
    stopLoss: (closes.at(-1)! - 15).toFixed(2),
    tp1: (closes.at(-1)! + 20).toFixed(2),
    tp2: (closes.at(-1)! + 40).toFixed(2),
    tp3: (closes.at(-1)! + 60).toFixed(2),

    indicators: {
      rsi: rsi.toFixed(2),
    macd: (macd?.MACD ?? 0).toFixed(2),
      ema20: ema20.toFixed(2),
      ema50: ema50.toFixed(2),
      ema200: ema200.toFixed(2),
      atr: 0,
      adx: 0,
      trend: ema20 > ema50 ? "Bullish" : "Bearish",
      buyScore: buy,
      sellScore: sell,
    },

    smc: {
      trend: ema20 > ema50 ? "Bullish" : "Bearish",
      bos: ema20 > ema50,
      choch: false,
      liquiditySweep: false,
      orderBlock: false,
      fvg: false,
    },
  };
}