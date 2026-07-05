export function calculateScore(
  buy: number,
  sell: number
) {
  const total = buy + sell;

  if (total === 0) return 50;

  return Math.round((buy / total) * 100);
}