import {
  EMA,
  RSI,
  MACD,
  ATR,
  ADX,
} from "technicalindicators";

// =========================
// EMA
// =========================
export function calculateEMA(
  prices: number[],
  period: number
): number {
  const values = EMA.calculate({
    values: prices,
    period,
  });

  if (values.length === 0) {
    return prices[prices.length - 1];
  }

  return Number(values[values.length - 1].toFixed(2));
}

// =========================
// RSI
// =========================
export function calculateRSI(
  prices: number[],
  period: number = 14
): number {
  const values = RSI.calculate({
    values: prices,
    period,
  });

  if (values.length === 0) {
    return 50;
  }

  return Number(values[values.length - 1].toFixed(2));
}

// =========================
// MACD
// =========================
export function calculateMACD(prices: number[]) {
  const values: any[] = MACD.calculate({
    values: prices,
    fastPeriod: 12,
    slowPeriod: 26,
    signalPeriod: 9,
    SimpleMAOscillator: false,
    SimpleMASignal: false,
  });

  if (values.length === 0) {
    return {
      value: 0,
      bullish: false,
    };
  }

  const last: any = values[values.length - 1];

  return {
    value: Number(((last.MACD ?? 0) as number).toFixed(2)),
    bullish: (last.MACD ?? 0) > (last.signal ?? 0),
  };
}

// =========================
// ATR
// =========================
export function calculateATR(
  high: number[],
  low: number[],
  close: number[]
): number {
  const values = ATR.calculate({
    high,
    low,
    close,
    period: 14,
  });

  if (values.length === 0) {
    return 0;
  }

  return Number(values[values.length - 1].toFixed(2));
}

// =========================
// ADX
// =========================
export function calculateADX(
  high: number[],
  low: number[],
  close: number[]
) {
  const values: any[] = ADX.calculate({
    high,
    low,
    close,
    period: 14,
  });

  if (values.length === 0) {
    return {
      value: 0,
      trend: false,
      plusDI: 0,
      minusDI: 0,
    };
  }

  const last: any = values[values.length - 1];

  return {
   value: Number(((last.adx ?? 0) as number).toFixed(2)),
  trend: (last.adx ?? 0) >= 25,
  plusDI: Number(((last.pdi ?? 0) as number).toFixed(2)),
  minusDI: Number(((last.mdi ?? 0) as number).toFixed(2)),
  };
}
