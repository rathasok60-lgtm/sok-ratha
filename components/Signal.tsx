import { getSignal } from "../lib/signal old";

export default async function Signal() {
  const ai = await getSignal();

  return (
    <div className="bg-slate-800 rounded-xl p-6 mt-6">
      <h2 className="text-yellow-400 text-2xl font-bold">
        AI Signal
      </h2>

      <p className={`text-5xl font-bold mt-4 ${ai.color}`}>
        {ai.signal}
      </p>

      <p className="text-gray-400 mt-2">
        Confidence: {ai.confidence}%
      </p>

      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-slate-900 rounded-lg p-4">
          <p className="text-gray-400">AI Score</p>
          <p className="text-cyan-400 text-3xl font-bold">
            {ai.aiScore}/100
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-4">
          <p className="text-gray-400">Recommendation</p>
          <p className="text-yellow-400 text-2xl font-bold">
            {ai.recommendation}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-gray-400">Entry</p>
          <p className="text-green-400 text-xl font-bold">
            {ai.entry}
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-gray-400">Stop Loss</p>
          <p className="text-red-400 text-xl font-bold">
            {ai.stopLoss}
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-gray-400">TP1</p>
          <p className="text-green-400 text-xl font-bold">
            {ai.tp1}
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-gray-400">TP2</p>
          <p className="text-green-400 text-xl font-bold">
            {ai.tp2}
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-gray-400">TP3</p>
          <p className="text-green-400 text-xl font-bold">
            {ai.tp3}
          </p>
        </div>
      </div>

      <h2 className="text-yellow-400 text-2xl font-bold mt-8">
        Indicators
      </h2>

      <div className="grid grid-cols-2 gap-3 mt-4">

        <div className="bg-slate-900 p-3 rounded">
          RSI : {ai.indicators.rsi}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          MACD : {ai.indicators.macd}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          EMA20 : {ai.indicators.ema20}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          EMA50 : {ai.indicators.ema50}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          EMA200 : {ai.indicators.ema200}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          ATR : {ai.indicators.atr}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          ADX : {ai.indicators.adx}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          Trend : {ai.indicators.trend}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          Buy Score : {ai.indicators.buyScore}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          Sell Score : {ai.indicators.sellScore}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          SMC Trend : {ai.smc.trend}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          BOS : {ai.smc.bos ? "✅ Yes" : "❌ No"}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          CHOCH : {ai.smc.choch ? "✅ Yes" : "❌ No"}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          Liquidity : {ai.smc.liquiditySweep ? "✅ Yes" : "❌ No"}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          Order Block : {ai.smc.orderBlock ? "✅ Yes" : "❌ No"}
        </div>

        <div className="bg-slate-900 p-3 rounded">
          FVG : {ai.smc.fvg ? "✅ Yes" : "❌ No"}
        </div>

      </div>
    </div>
  );
}