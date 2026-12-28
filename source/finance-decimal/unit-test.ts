import { expect, test } from "vitest";
import {
  addDecimals,
  centsOf,
  compareDecimals,
  productCents,
  subtractDecimals,
} from "@sharadox/micael-pires-web-library/finance-decimal";

test("sums are exact, where floats are not", () => {
  expect(0.1 + 0.2).not.toBe(0.3);
  expect(addDecimals("0.1", "0.2")).toBe("0.3");
  expect(addDecimals("0.00000001", "1.5", "-0.50000001")).toBe("1");
  expect(addDecimals()).toBe("0");
  expect(addDecimals("-2.25", "1")).toBe("-1.25");
  expect(addDecimals("-0.5")).toBe("-0.5");
  expect(subtractDecimals("1", "0.00000001")).toBe("0.99999999");
});

test("comparisons", () => {
  expect(compareDecimals("0.10", "0.1")).toBe(0);
  expect(compareDecimals("2", "10")).toBe(-1);
  expect(compareDecimals("-1", "-2")).toBe(1);
});

test("euros to cents, rounded half up once", () => {
  expect(centsOf("12.345")).toBe(1235);
  expect(centsOf("-12.345")).toBe(-1235);
  expect(centsOf("7")).toBe(700);
  expect(() => centsOf("1,5")).toThrow(RangeError);
});

test("quantity times price, in cents, even for tiny prices and long quantities", () => {
  expect(productCents("0.12345678", "85432.10")).toBe(1054717);
  expect(productCents("12000000", "0.0000123")).toBe(14760);
  expect(productCents("0.5", "1e-7")).toBe(0);
  expect(productCents("3", "1.005")).toBe(302);
});
