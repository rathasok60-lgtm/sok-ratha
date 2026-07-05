"use client";

export default function Chart() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 h-[500px]">
      <h2 className="text-xl font-bold text-yellow-400 mb-4">
        Live Chart
      </h2>

      <iframe
        src="https://s.tradingview.com/widgetembed/?frameElementId=tradingview&symbol=OANDA:XAUUSD&interval=15&theme=dark&style=1&locale=en"
        width="100%"
        height="420"
        frameBorder="0"
      />
    </div>
  );
}