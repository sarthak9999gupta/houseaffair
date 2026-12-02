export const inr = (n: number) =>
  "₹" + Math.round(Math.max(0, n)).toLocaleString("en-IN");

/** 1,85,00,000 -> "₹1.85 crore"; 45,00,000 -> "₹45 lakh". */
export function inrWords(n: number) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(n % 1e7 === 0 ? 0 : 2)} crore`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(n % 1e5 === 0 ? 0 : 1)} lakh`;
  return inr(n);
}
