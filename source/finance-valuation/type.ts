import type { FinanceAssetKind, FinanceHolding } from "@sharadox/micael-pires-web-library/finance-summary/type";

/** One holding valued: its price (and where it came from), value, cost, result and share, in whole cents. */
export type FinanceHoldingValue = {
  holding: FinanceHolding;
  /** The price of one unit in euros, as a decimal text; undefined when no price is known. */
  priceEur?: string;
  /** `live` (from the price source just now), `last-known` (a stock or an ETF's, with `priceAt`) or `missing`. */
  priceSource: "live" | "last-known" | "missing";
  /** The day of a last-known price, `yyyy-mm-dd`. */
  priceAt?: string;
  /** Quantity times price, null without a price. */
  valueCents: number | null;
  costCents: number;
  /** Value minus cost, null without a price. */
  resultCents: number | null;
  /** Its share of every priced holding's value, in basis points (4707 is 47.07%), null without a price. */
  shareBasisPoints: number | null;
};

/** The whole portfolio's figures, in whole cents. */
export type FinanceTotals = {
  depositedCents: number;
  withdrawnCents: number;
  /** Deposited minus withdrawn. */
  netInvestedCents: number;
  /** Results already closed (sales, futures, interest). */
  realizedCents: number;
  /** Every priced holding's value now. */
  valueCents: number;
  /** Value now, plus what was withdrawn, minus what was deposited. */
  allTimeResultCents: number;
  /** How many holdings have no price (left out of the value). */
  unpriced: number;
};

/** One slice of a split: a kind or a place, and its value. */
export type FinanceSlice<Key extends string = string> = { key: Key; valueCents: number };

/** A split by asset kind. */
export type FinanceKindSlice = FinanceSlice<FinanceAssetKind>;
