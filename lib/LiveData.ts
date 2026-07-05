export async function getGoldPrices() {
  const response = await fetch(
    "https://api.gold-api.com/price/XAU"
  );

  const data = await response.json();

  return data.price;
}