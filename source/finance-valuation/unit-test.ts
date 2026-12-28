import { expect, test } from "vitest";
import {
  financeTotals,
  splitByKind,
  splitByPlace,
  valueHoldings,
} from "@sharadox/micael-pires-web-library/finance-valuation";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

const PRICES = { bitcoin: "80000", ethereum: "3000", solana: "150", "usd-coin": "0.95" };

test("each holding: quantity times price, its cost, its result and its share, exact to the cent", () => {
  const values = valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, PRICES);
  expect(values.map((value) => [value.holding.asset, value.valueCents, value.costCents, value.resultCents])).toEqual([
    ["BTC", 673600, 421050, 252550],
    ["BTC", 84000, 69000, 15000],
    ["ETH", 225000, 165000, 60000],
    ["SOL", 93000, 72040, 20960],
    ["USDC", 33641, 35000, -1359],
    ["VWCE", 170616, 126000, 44616],
    ["IWDA", 81080, 72000, 9080],
    ["ASML", 70240, 61000, 9240],
  ]);
  expect(values[0]).toMatchObject({ priceEur: "80000", priceSource: "live", shareBasisPoints: 4707 });
  expect(values[5]).toMatchObject({ priceEur: "142.18", priceSource: "last-known", priceAt: "2026-12-24" });
  expect(values.reduce((total, value) => total + value.shareBasisPoints!, 0)).toBeGreaterThanOrEqual(9998);
});

test("totals: invested, value now, the all-time result (value + withdrawn − deposited) and the realized part", () => {
  const values = valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, PRICES);
  expect(financeTotals(SAMPLE_FINANCE_SUMMARY, values)).toEqual({
    depositedCents: 950000,
    withdrawnCents: 235000,
    netInvestedCents: 715000,
    realizedCents: 41235,
    valueCents: 1431177,
    allTimeResultCents: 716177,
    unpriced: 0,
  });
});

test("a holding without a price has no value, result or share, and the totals say how many", () => {
  const values = valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, { bitcoin: "80000" });
  const solana = values.find((value) => value.holding.asset === "SOL")!;
  expect(solana).toMatchObject({ priceSource: "missing", valueCents: null, resultCents: null, shareBasisPoints: null });
  expect(solana.priceEur).toBeUndefined();
  expect(financeTotals(SAMPLE_FINANCE_SUMMARY, values).unpriced).toBe(3);
  expect(valueHoldings([], {})).toEqual([]);
  const nothing = valueHoldings([SAMPLE_FINANCE_SUMMARY.holdings[3]!], {});
  expect(nothing[0]!.shareBasisPoints).toBeNull();
});

test("the split by kind (in a fixed order) and by place (largest first)", () => {
  const values = valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, PRICES);
  expect(splitByKind(values)).toEqual([
    { key: "crypto", valueCents: 1075600 },
    { key: "stablecoin", valueCents: 33641 },
    { key: "stock", valueCents: 70240 },
    { key: "etf", valueCents: 251696 },
  ]);
  expect(splitByPlace(values)).toEqual([
    { key: "trezor", valueCents: 673600 },
    { key: "etoro", valueCents: 321936 },
    { key: "metamask", valueCents: 225000 },
    { key: "kraken", valueCents: 117641 },
    { key: "phantom", valueCents: 93000 },
  ]);
  expect(splitByKind(valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings.slice(0, 1), {}))).toEqual([]);
});
