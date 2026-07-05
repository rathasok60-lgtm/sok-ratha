export function trendStrength(
  adx: number
) {
  if (adx >= 40) return "VERY STRONG";
  if (adx >= 30) return "STRONG";
  if (adx >= 25) return "MEDIUM";
  if (adx >= 20) return "WEAK";

  return "SIDEWAYS";
}