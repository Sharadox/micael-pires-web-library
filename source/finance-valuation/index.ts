import { divideInteger } from "@sharadox/money-web-library/integer-divide";
import { centsOf, productCents } from "@sharadox/micael-pires-web-library/finance-decimal";
import type {
  FinanceAssetKind,
  FinanceHolding,
  FinanceSummary,
} from "@sharadox/micael-pires-web-library/finance-summary/type";
import type {
  FinanceHoldingValue,
  FinanceKindSlice,
  FinanceSlice,
  FinanceTotals,
} from "@sharadox/micael-pires-web-library/finance-valuation/type";

const KIND_ORDER: readonly FinanceAssetKind[] = ["crypto", "stablecoin", "stock", "etf"];

/**
 * Values every holding exactly: a crypto holding at its price in `prices` (euros per unit as decimal texts, keyed by
 * CoinGecko id), a stock or an ETF at its last known price; then its result (value minus cost) and its share of the
 * priced total, all in whole cents. A holding without a price has none of them.
 *
 * @example
 * valueHoldings(summary.holdings, { bitcoin: "80000" })[0].valueCents; // 673600 for 0.0842 BTC
 */
export function valueHoldings(
  holdings: readonly FinanceHolding[],
  prices: Readonly<Record<string, string>>,
): FinanceHoldingValue[] {
  const priced = holdings.map((holding) => {
    const costCents = centsOf(holding.costEur);
    const live = "coingeckoId" in holding.price ? prices[holding.price.coingeckoId] : undefined;
    const known = "lastKnownEur" in holding.price ? holding.price : undefined;
    const priceEur = live ?? known?.lastKnownEur;
    const valueCents = priceEur === undefined ? null : productCents(holding.quantity, priceEur);
    return {
      holding,
      ...(priceEur === undefined ? {} : { priceEur }),
      priceSource: live !== undefined ? ("live" as const) : known ? ("last-known" as const) : ("missing" as const),
      ...(known ? { priceAt: known.at } : {}),
      valueCents,
      costCents,
      resultCents: valueCents === null ? null : valueCents - costCents,
    };
  });
  const total = priced.reduce((sum, value) => sum + (value.valueCents ?? 0), 0);
  return priced.map((value) => ({
    ...value,
    shareBasisPoints:
      value.valueCents === null || total === 0
        ? null
        : Number(divideInteger(BigInt(value.valueCents) * 10_000n, BigInt(total))),
  }));
}

/**
 * The portfolio's totals: deposited, withdrawn, net invested and realized from the summary, the value now from the
 * valued holdings, and the all-time result (value now + withdrawn − deposited).
 *
 * @example
 * financeTotals(summary, valueHoldings(summary.holdings, prices)).allTimeResultCents;
 */
export function financeTotals(summary: FinanceSummary, values: readonly FinanceHoldingValue[]): FinanceTotals {
  const depositedCents = centsOf(summary.totals.depositedEur);
  const withdrawnCents = centsOf(summary.totals.withdrawnEur);
  const valueCents = values.reduce((sum, value) => sum + (value.valueCents ?? 0), 0);
  return {
    depositedCents,
    withdrawnCents,
    netInvestedCents: centsOf(summary.totals.netInvestedEur),
    realizedCents: centsOf(summary.totals.realizedResultEur),
    valueCents,
    allTimeResultCents: valueCents + withdrawnCents - depositedCents,
    unpriced: values.filter((value) => value.valueCents === null).length,
  };
}

const split = (values: readonly FinanceHoldingValue[], key: (value: FinanceHoldingValue) => string): FinanceSlice[] => {
  const sums = new Map<string, number>();
  for (const value of values)
    if (value.valueCents !== null) sums.set(key(value), (sums.get(key(value)) ?? 0) + value.valueCents);
  return [...sums].map(([name, valueCents]) => ({ key: name, valueCents }));
};

/**
 * The value now by kind (crypto, stablecoins, stocks, ETFs, in that order), leaving out kinds with no priced holding.
 *
 * @example
 * splitByKind(values); // [{ key: "crypto", valueCents: 1075600 }, …]
 */
export function splitByKind(values: readonly FinanceHoldingValue[]): FinanceKindSlice[] {
  return (split(values, (value) => value.holding.kind) as FinanceKindSlice[]).sort(
    (first, second) => KIND_ORDER.indexOf(first.key) - KIND_ORDER.indexOf(second.key),
  );
}

/**
 * The value now by place (an exchange, a broker, a wallet), the largest first.
 *
 * @example
 * splitByPlace(values)[0]; // { key: "trezor", valueCents: 673600 }
 */
export function splitByPlace(values: readonly FinanceHoldingValue[]): FinanceSlice[] {
  return split(values, (value) => value.holding.place).sort((first, second) => second.valueCents - first.valueCents);
}
