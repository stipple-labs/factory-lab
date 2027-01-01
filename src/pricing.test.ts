import { describe, expect, it } from "vitest";
import { applyDiscount, formatUsd } from "./pricing.js";

describe("pricing", () => {
  it("applies percentage discounts accurately", () => {
    expect(applyDiscount(1000, 20)).toBe(800);
  });

  it("formats positive cents as USD", () => {
    expect(formatUsd(1250)).toBe("$12.50");
  });
});
