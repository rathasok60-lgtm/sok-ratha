import { calculateSMC } from "./smc";
import { getMarketData } from "./market";
import {
  calculateEMA,
  calculateRSI,
  calculateMACD,
  calculateATR,
  calculateADX,
} from "./indicators";

import { calculateAIScore } from "./ai";

export async function getSignal() {
  const candles = await getMarketData("15min", 250);
if (candles.length === 0) {
  return {
    smc: {
      trend: "UNKNOWN",
      bos: false,
      choch: false,
      liquiditySweep: false,
      orderBlock: false,
      fvg: false,
    },

    signal: "HOLD",
    confidence: 0,
    color: "text-yellow-400",

    aiScore: 0,
    recommendation: "API Unavailable",

    entry: 0,
    stopLoss: 0,
    tp1: 0,
    tp2: 0,
    tp3: 0,

    indicators: {
      rsi: "0",
      ema20: "0",
      ema50: "0",
      ema200: "0",
      macd: "-",
      atr: "0",
      adx: "0",
      trend: "No Data",
      buyScore: 0,
      sellScore: 0,
    },
  };
}
  const closes = candles.map((c) => c.close);
  const highs = candles.map((c) => c.high);
  const lows = candles.map((c) => c.low);

  const currentPrice = closes[closes.length - 1];

  const ema20Value = calculateEMA(closes, 20);
  const ema50Value = calculateEMA(closes, 50);
  const ema200Value = calculateEMA(closes, 200);

  const ema20 = currentPrice > ema20Value;
  const ema50 = currentPrice > ema50Value;
  const ema200 = currentPrice > ema200Value;



const rsi = calculateRSI(closes);
const macd = calculateMACD(closes);
const atr = calculateATR(highs, lows, closes);
const adx = calculateADX(highs, lows, closes);

const smc = calculateSMC(highs, lows, closes);

const ai = calculateAIScore({
  ema20,
  ema50,
  ema200,

  macdBullish: macd.bullish,
  rsi,
  adxTrend: adx.trend,

  smcTrend: smc.trend === "BULLISH",
  bos: smc.bos,
  choch: smc.choch,
  liquidity: smc.liquiditySweep,

  orderBlock: smc.orderBlock,
  fvg: smc.fvg,

});

  const signal = ai.signal;
  const confidence = ai.confidence;
  const color =
    signal === "BUY"
      ? "text-green-500"
      : signal === "SELL"
      ? "text-red-500"
      : "text-yellow-400";

  const entry = Number(currentPrice.toFixed(2));

  let stopLoss = entry;
  let tp1 = entry;
  let tp2 = entry;
  let tp3 = entry;

  if (signal === "BUY") {
    stopLoss = Number((entry - atr * 2).toFixed(2));
    tp1 = Number((entry + atr * 2).toFixed(2));
    tp2 = Number((entry + atr * 4).toFixed(2));
    tp3 = Number((entry + atr * 6).toFixed(2));
  }

  if (signal === "SELL") {
    stopLoss = Number((entry + atr * 2).toFixed(2));
    tp1 = Number((entry - atr * 2).toFixed(2));
    tp2 = Number((entry - atr * 4).toFixed(2));
    tp3 = Number((entry - atr * 6).toFixed(2));
  }
return {
  smc: {
    trend: smc.trend,
    bos: smc.bos,
    choch: smc.choch,
    liquiditySweep: smc.liquiditySweep,
    orderBlock: smc.orderBlock,
    fvg: smc.fvg,
  },

  signal,
  confidence,
  color,

  aiScore: ai.aiScore,
  recommendation: ai.recommendation,

  entry,
  stopLoss,
  tp1,
  tp2,
  tp3,

  indicators: {
    rsi: rsi.toFixed(2),

    ema20: ema20Value.toFixed(2),
    ema50: ema50Value.toFixed(2),
    ema200: ema200Value.toFixed(2),

    macd: macd.bullish ? "Bullish" : "Bearish",

    atr: atr.toFixed(2),

    adx: adx.value.toFixed(2),

    trend: adx.trend ? "Strong Trend" : "Weak Trend",

    buyScore: ai.buyScore,
    sellScore: ai.sellScore,
  },
};
}
