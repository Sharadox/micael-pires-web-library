import type { FinanceTransactionKind } from "@sharadox/micael-pires-web-library/finance-summary/type";

/** What the History shows: any of a year, a kind, a place and an asset (each left out shows all). */
export type FinanceTransactionFilter = {
  year?: number;
  kind?: FinanceTransactionKind;
  place?: string;
  asset?: string;
};

/** The History's order: a column and a direction. */
export type FinanceTransactionSort = {
  key: "date" | "kind" | "place" | "asset" | "value";
  direction: "ascending" | "descending";
};

/** The values the History's filters offer, from the transactions there are. */
export type FinanceTransactionChoices = {
  years: number[];
  kinds: FinanceTransactionKind[];
  places: string[];
  assets: string[];
};
