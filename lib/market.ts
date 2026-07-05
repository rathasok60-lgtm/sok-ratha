const API_KEY = process.env.NEXT_PUBLIC_TWELVE_DATA_API_KEY!;

const BASE_URL = "https://api.twelvedata.com/time_series";

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  time: string;
}

export async function getMarketData(
  interval: string = "15min",
  outputsize: number = 200
): Promise<Candle[]> {
  const url =
    `${BASE_URL}?symbol=XAU/USD` +
    `&interval=${interval}` +
    `&outputsize=${outputsize}` +
    `&apikey=${API_KEY}`;

  try {
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("HTTP Error:", response.status, response.statusText);

      try {
        const text = await response.text();
        console.error(text);
      } catch {}

      return [];
    }

    const data = await response.json();

    if (data.status === "error") {
      console.error("TwelveData:", data.message);
      return [];
    }

    if (!data.values || !Array.isArray(data.values)) {
      console.error("No market data");
      return [];
    }

    return data.values
      .reverse()
      .map((candle: any) => ({
        open: Number(candle.open),
        high: Number(candle.high),
        low: Number(candle.low),
        close: Number(candle.close),
        time: candle.datetime,
      }));
  } catch (error) {
    console.error("Fetch Error:", error);
    return [];
  }
}

export async function getCurrentPrice(): Promise<number> {
  const candles = await getMarketData("1min", 1);

  if (candles.length === 0) {
    return 0;
  }

  return candles[0].close;
}