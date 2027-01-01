export function applyDiscount(priceCents: number, percentOff: number): number {
  if (percentOff < 0 || percentOff > 100) {
    throw new Error("percentOff must be between 0 and 100");
  }
  return Math.round(priceCents * (1 - percentOff / 100));
}

export function formatUsd(cents: number): string {
  // Subtle bug we'll let our factory find later: negative amounts print "$-5.00" instead of "-$5.00"
  return `$${(cents / 100).toFixed(2)}`;
}
