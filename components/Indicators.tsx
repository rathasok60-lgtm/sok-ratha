import { getSignal } from "../lib/signal old";

export default async function Signal() {
  const ai = await getSignal();

  return (
    <div className="bg-slate-800 rounded-xl p-5 mt-6">
      <h2 className="text-xl font-bold text-yellow-400 mb-4">
        AI Signal
      </h2>

      <p className={`text-5xl font-bold ${ai.color}`}>
        {ai.signal}
      </p>

      <p className="text-gray-300 mt-2">
        Confidence: <b>{ai.confidence}%</b>
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">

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
          <p className="text-green-400 font-bold">
            {ai.tp1}
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-3">
          <p className="text-gray-400">TP2</p>
          <p className="text-green-400 font-bold">
            {ai.tp2}
          </p>
        </div>

        <div className="bg-slate-900 rounded-lg p-3 col-span-2">
          <p className="text-gray-400">TP3</p>
          <p className="text-green-400 text-xl font-bold">
            {ai.tp3}
          </p>
        </div>

      </div>
    </div>
  );
}