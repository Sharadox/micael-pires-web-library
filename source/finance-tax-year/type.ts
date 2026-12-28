import type { FinanceTaxYear } from "@sharadox/micael-pires-web-library/finance-summary/type";

/**
 * A tax year as the Taxes section shows it: `declared` (the record says so and nothing is left), `in-progress` (the
 * record's own year or later: not due yet) or `not-declared` (an earlier year, not declared or with items left).
 */
export type FinanceTaxStatus = "declared" | "in-progress" | "not-declared";

/** A tax year, its state, and its figures in whole cents. */
export type FinanceTaxYearView = FinanceTaxYear & {
  status: FinanceTaxStatus;
  /** Crypto held under 365 days: taxable gain minus loss. */
  cryptoNetCents: number;
  /** Shares: gain minus loss. */
  stocksNetCents: number;
  /** The sum of the items the record shows as not declared yet. */
  undeclaredCents: number;
  /** The 28% autonomous rate on the positive nets: an estimate, not tax advice (aggregation may be lower). */
  estimateCents: number;
};
