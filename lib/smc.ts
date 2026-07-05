export interface SMCResult {
  trend: "BULLISH" | "BEARISH";
  bos: boolean;
  choch: boolean;
  liquiditySweep: boolean;

  orderBlock: boolean;
  fvg: boolean;
}

export function calculateSMC(
  highs: number[],
  lows: number[],
  closes: number[]
): SMCResult {

  const len = closes.length;

  const bos = highs[len - 1] > highs[len - 2];

  const choch =
    (closes[len - 2] < closes[len - 3] &&
      closes[len - 1] > closes[len - 2]) ||
    (closes[len - 2] > closes[len - 3] &&
      closes[len - 1] < closes[len - 2]);

  const liquiditySweep =
    lows[len - 1] < lows[len - 2] &&
    closes[len - 1] > lows[len - 2];

  const orderBlock =
    closes[len - 2] < closes[len - 3] &&
    closes[len - 1] > highs[len - 2];

  const fvg =
    lows[len - 1] > highs[len - 3];

  const trend =
    closes[len - 1] > closes[len - 20]
      ? "BULLISH"
      : "BEARISH";

  return {
    trend,
    bos,
    choch,
    liquiditySweep,
    orderBlock,
    fvg,
  };
}