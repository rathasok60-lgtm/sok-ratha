export type SignalType = "BUY" | "SELL" | "HOLD";

export type ConfidenceLevel =
  | "VERY LOW"
  | "LOW"
  | "MEDIUM"
  | "HIGH"
  | "VERY HIGH";

export interface AIReason {
  title: string;
  passed: boolean;
  weight: number;

}

export interface MarketContext {
  price: number;

  ema20: boolean;
  ema50: boolean;
  ema200: boolean;

  rsi: number;
  macdBullish: boolean;
  adx: number;

  smcTrend: boolean;

  bos: boolean;
  choch: boolean;
  liquidity: boolean;

  orderBlock: boolean;
  fvg: boolean;
}

export interface DecisionResult {recommendation: string;

trend: string;

explanation: string;

  signal: SignalType;

  confidence: number;

  confidenceLevel: ConfidenceLevel;

  buyProbability: number;

  sellProbability: number;

  buyScore: number;

  sellScore: number;

  reasons: AIReason[];

}export interface DecisionResult {
  signal: SignalType;

  confidence: number;

  confidenceLevel: ConfidenceLevel;

  buyProbability: number;

  sellProbability: number;

  buyScore: number;

  sellScore: number;

  reasons: AIReason[];

  recommendation: string;

  trend: string;

  explanation: string;
}