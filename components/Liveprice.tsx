"use client";

import { useEffect, useState } from "react";

export default function Liveprice() {
  const [price, setPrice] = useState("Loading...");

  useEffect(() => {
    async function fetchPrice() {
      try {
   const apiKey = process.env.NEXT_PUBLIC_TWELVE_DATA_API_KEY;

console.log("LIVE API KEY:", apiKey);

const res = await fetch(
  `https://api.twelvedata.com/price?symbol=XAU/USD&apikey=${apiKey}`
);
        const data = await res.json();

console.log("LIVE DATA:", data);

        if (data.price) {
          setPrice(Number(data.price).toFixed(2));
        } else {
          console.log(data);
          setPrice(JSON.stringify(data));
        }
      } catch (err) {
        console.log(err);
        setPrice("Connection Error");
      }
    }

    fetchPrice();

    const timer = setInterval(fetchPrice, 10000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-800 rounded-xl p-5 mt-6">
      <h2 className="text-xl font-bold text-yellow-400">
        Live Gold Price
      </h2>

      <p className="text-4xl font-bold mt-3 text-green-400">
        {price}
      </p>

      <p className="text-gray-400 mt-2">
        Auto refresh every 10 seconds
      </p>
    </div>
  );
}