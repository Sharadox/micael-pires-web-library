import { expect, test } from "vitest";
import {
  filterTransactions,
  sortTransactions,
  transactionChoices,
} from "@sharadox/micael-pires-web-library/finance-transaction-filter";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

const { transactions } = SAMPLE_FINANCE_SUMMARY;

test("filters by year, kind, place and asset, together", () => {
  expect(filterTransactions(transactions, {})).toHaveLength(transactions.length);
  expect(filterTransactions(transactions, { year: 2023 })).toHaveLength(6);
  expect(filterTransactions(transactions, { kind: "buy" })).toHaveLength(12);
  expect(filterTransactions(transactions, { place: "etoro" })).toHaveLength(9);
  expect(filterTransactions(transactions, { asset: "BTC" })).toHaveLength(6);
  expect(filterTransactions(transactions, { year: 2023, kind: "buy" }).map((item) => item.date)).toEqual([
    "2023-10-03",
  ]);
});

test("sorts by date, value (unknown values last), or a text column, newest first on a tie", () => {
  expect(sortTransactions(transactions, { key: "date", direction: "descending" })[0]!.date).toBe("2026-12-02");
  expect(sortTransactions(transactions, { key: "date", direction: "ascending" })[0]!.date).toBe("2021-03-02");
  const byValue = sortTransactions(transactions, { key: "value", direction: "descending" });
  expect(byValue[0]!.valueEur).toBe("2200");
  expect(byValue.at(-1)!.valueEur).toBeUndefined();
  const ascending = sortTransactions(transactions, { key: "value", direction: "ascending" });
  expect(ascending[0]!.valueEur).toBe("-48.60");
  expect(ascending.at(-1)!.valueEur).toBeUndefined();
  const byAsset = sortTransactions(transactions, { key: "asset", direction: "ascending" });
  expect(byAsset.slice(0, 2).map((item) => [item.asset, item.date])).toEqual([
    ["ASML", "2026-02-10"],
    ["BTC", "2026-08-21"],
  ]);
  expect(sortTransactions(transactions, { key: "kind", direction: "descending" })[0]!.kind).toBe("withdrawal");
  expect(sortTransactions(transactions, { key: "place", direction: "ascending" })[0]!.place).toBe("binance");
});

test("the choices the filters offer: years newest first, kinds in their order, places and assets sorted", () => {
  expect(transactionChoices(transactions)).toEqual({
    years: [2026, 2025, 2024, 2023, 2022, 2021],
    kinds: [
      "deposit",
      "withdrawal",
      "buy",
      "sell",
      "swap",
      "transfer",
      "fee",
      "staking-reward",
      "interest",
      "dividend",
      "futures-result",
    ],
    places: ["binance", "etoro", "kraken", "metamask", "phantom"],
    assets: ["ASML", "BTC", "DOT", "ETH", "EUR", "IWDA", "SOL", "USD", "USDC", "USDT", "VWCE"],
  });
});
