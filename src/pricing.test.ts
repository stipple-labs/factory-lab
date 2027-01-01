import { describe, expect, it } from "vitest";
import { applyCoupon, applyDiscount, formatUsd } from "./pricing.js";

describe("pricing", () => {
  it("applies percentage discounts accurately", () => {
    expect(applyDiscount(1000, 20)).toBe(800);
  });

  describe("formatUsd", () => {
    it("formats positive cents as USD", () => {
      expect(formatUsd(1250)).toBe("$12.50");
      expect(formatUsd(5)).toBe("$0.05");
    });

    it("formats negative cents with a leading minus sign before the dollar sign", () => {
      expect(formatUsd(-500)).toBe("-$5.00");
      expect(formatUsd(-1)).toBe("-$0.01");
      expect(formatUsd(-1250)).toBe("-$12.50");
    });

    it("formats zero and negative zero as $0.00", () => {
      expect(formatUsd(0)).toBe("$0.00");
      expect(formatUsd(-0)).toBe("$0.00");
    });

    it("omits the minus sign for tiny negative amounts that round to zero", () => {
      expect(formatUsd(-0.001)).toBe("$0.00");
      expect(formatUsd(-0.4)).toBe("$0.00");
      expect(formatUsd(-0.6)).toBe("-$0.01");
    });

    it("throws on non-finite numeric cents", () => {
      expect(() => formatUsd(Number.NaN)).toThrow(/finite/i);
      expect(() => formatUsd(Number.POSITIVE_INFINITY)).toThrow(/finite/i);
      expect(() => formatUsd(Number.NEGATIVE_INFINITY)).toThrow(/finite/i);
    });
  });

  describe("applyCoupon", () => {
    it("applies 10% off for SAVE10", () => {
      expect(applyCoupon(1000, "SAVE10")).toBe(900);
      expect(applyCoupon(999, "SAVE10")).toBe(899);
    });

    it("applies 20% off for SAVE20", () => {
      expect(applyCoupon(1000, "SAVE20")).toBe(800);
      expect(applyCoupon(999, "SAVE20")).toBe(799);
    });

    it("handles coupon codes case-insensitively and trims whitespace", () => {
      expect(applyCoupon(1000, "save10")).toBe(900);
      expect(applyCoupon(1000, "SaVe20")).toBe(800);
      expect(applyCoupon(1000, "  SAVE10  ")).toBe(900);
      expect(applyCoupon(1000, "\t save20 \n")).toBe(800);
    });

    it("returns 0 when priceCents is 0 or -0", () => {
      expect(applyCoupon(0, "SAVE10")).toBe(0);
      expect(applyCoupon(0, "SAVE20")).toBe(0);
      expect(Object.is(applyCoupon(-0, "SAVE10"), 0)).toBe(true);
    });

    it("throws on unknown or blank coupon codes", () => {
      expect(() => applyCoupon(1000, "SAVE30")).toThrow(/unknown coupon code/i);
      expect(() => applyCoupon(1000, "")).toThrow(/unknown coupon code/i);
      expect(() => applyCoupon(1000, "   ")).toThrow(/unknown coupon code/i);
      expect(() => applyCoupon(1000, "SAVE 10")).toThrow(/unknown coupon code/i);
      expect(() => applyCoupon(1000, "toString")).toThrow(/unknown coupon code/i);
    });

    it("throws on negative priceCents", () => {
      expect(() => applyCoupon(-1, "SAVE10")).toThrow(/non-negative/i);
      expect(() => applyCoupon(-500, "SAVE20")).toThrow(/non-negative/i);
    });

    it("throws on non-finite numeric priceCents", () => {
      expect(() => applyCoupon(Number.NaN, "SAVE10")).toThrow(/finite/i);
      expect(() => applyCoupon(Number.POSITIVE_INFINITY, "SAVE10")).toThrow(/finite/i);
      expect(() => applyCoupon(Number.NEGATIVE_INFINITY, "SAVE20")).toThrow(/finite/i);
    });
  });
});
