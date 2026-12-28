import { expect, test } from "vitest";
import {
  euroText,
  placeName,
  priceText,
  quantityText,
  shareText,
  timeText,
} from "@sharadox/micael-pires-web-library/finance-text";

test("euros from cents, exact, with a sign when asked", () => {
  expect(euroText(1431177, "en")).toBe("€14,311.77");
  expect(euroText(1431177, "pt").replace(/\s/g, " ")).toBe("14 311,77 €");
  expect(euroText(-1359, "en")).toBe("-€13.59");
  expect(euroText(716177, "en", { sign: true })).toBe("+€7,161.77");
  expect(euroText(0, "en", { sign: true })).toBe("€0.00");
  expect(euroText(1075600, "en", { compact: true })).toBe("€10.8K");
  expect(euroText(33641, "pt", { compact: true }).replace(/\s/g, " ")).toBe("336,4 €");
});

test("quantities and prices, exactly as written, in the reader's way", () => {
  expect(quantityText("0.0842", "en")).toBe("0.0842");
  expect(quantityText("12000000", "pt").replace(/\s/g, " ")).toBe("12 000 000");
  expect(quantityText("0.123456789012", "en")).toBe("0.123456789012");
  expect(priceText("80000.5", "en")).toBe("€80,000.50");
  expect(priceText("1.2e-7", "en")).toBe("€0.00000012");
});

test("a share in basis points as a percentage; a time; a place's name", () => {
  expect(shareText(4707, "en")).toBe("47.07%");
  expect(shareText(4707, "pt").replace(/\s/g, " ")).toBe("47,07%");
  expect(timeText(Date.UTC(2026, 11, 28, 9, 5), "en", "UTC")).toBe("Dec 28, 2026, 9:05 AM");
  expect(timeText(Date.UTC(2026, 5, 1, 12), "pt")).toContain("2026");
  expect(placeName("metamask")).toBe("MetaMask");
  expect(placeName("old-metamask")).toBe("Old MetaMask");
  expect(placeName("etoro")).toBe("eToro");
  expect(placeName("some-new-place")).toBe("Some New Place");
});
