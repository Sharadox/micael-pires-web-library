import type { FinanceTaxYear } from "@sharadox/micael-pires-web-library/finance-summary/type";

/** A tax year as the Taxes section shows it: its status and lines, when it is declared, and its figures in cents. */
export type FinanceTaxYearView = FinanceTaxYear & {
  /** The export's own year or later: the year isn't over, so nothing is due yet. */
  inProgress: boolean;
  /** Its filing window closed before the export ran and it has something to declare: it can still be declared, late. */
  late: boolean;
  /** The filing window, 1 April to 30 June of the next year, `yyyy-mm-dd`. */
  filingFrom: string;
  filingUntil: string;
  /** Crypto held under 365 days: taxable gain minus loss. */
  cryptoNetCents: number;
  /** Shares: gain minus loss. */
  stocksNetCents: number;
  /** The 28% autonomous rate on the positive nets: an estimate, not tax advice (aggregation may be lower). */
  estimateCents: number;
};
