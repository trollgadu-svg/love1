export const inrToUsd = (inr: number): number => Math.round(inr / 83);

export const formatCurrency = (inr: number, showInr: boolean = true, showUsd: boolean = true): string => {
  const parts: string[] = [];
  if (showInr) parts.push(`₹${inr.toLocaleString()}`);
  if (showUsd) parts.push(`$${inrToUsd(inr)}`);
  return parts.join(' (') + (showInr && showUsd ? ')' : '');
};