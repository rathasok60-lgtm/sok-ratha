export default function Timeframes() {
  return (
    <div className="bg-slate-800 rounded-xl p-5 mt-6">
      <h2 className="text-xl font-bold text-yellow-400 mb-4">
        Multi Timeframe
      </h2>

      <div className="flex gap-3 flex-wrap">
        <span>🟢 M1</span>
        <span>🟢 M5</span>
        <span>🟢 M15</span>
        <span>🟢 H1</span>
        <span>🟢 H4</span>
        <span>🟢 D1</span>
      </div>
    </div>
  );
}