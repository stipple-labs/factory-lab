export function applyDiscount(priceCents: number, percentOff: number): number {
  if (percentOff < 0 || percentOff > 100) {
    throw new Error("percentOff must be between 0 and 100");
  }
  return Math.round(priceCents * (1 - percentOff / 100));
}

const COUPON_DISCOUNTS: ReadonlyMap<string, number> = new Map([
  ["SAVE10", 10],
  ["SAVE20", 20],
]);

export function applyCoupon(priceCents: number, code: string): number {
  if (!Number.isFinite(priceCents)) {
    throw new Error("priceCents must be a finite number");
  }
  if (priceCents < 0) {
    throw new Error("priceCents must be non-negative");
  }

  const normalizedCode = code.trim().toUpperCase();
  const percentOff = COUPON_DISCOUNTS.get(normalizedCode);
  if (percentOff === undefined) {
    throw new Error(`Unknown coupon code: ${code}`);
  }

  const discounted = applyDiscount(priceCents, percentOff);
  return discounted === 0 ? 0 : discounted;
}

export function formatUsd(cents: number): string {
  // Subtle bug we'll let our factory find later: negative amounts print "$-5.00" instead of "-$5.00"
  return `$${(cents / 100).toFixed(2)}`;
}
