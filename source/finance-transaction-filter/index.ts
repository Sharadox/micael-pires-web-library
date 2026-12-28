import { compareDecimals } from "@sharadox/micael-pires-web-library/finance-decimal";
import type {
  FinanceTransaction,
  FinanceTransactionKind,
} from "@sharadox/micael-pires-web-library/finance-summary/type";
import type {
  FinanceTransactionChoices,
  FinanceTransactionFilter,
  FinanceTransactionSort,
} from "@sharadox/micael-pires-web-library/finance-transaction-filter/type";

const KIND_ORDER: readonly FinanceTransactionKind[] = [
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
];

/**
 * The transactions matching every filter given (year, kind, place, asset).
 *
 * @example
 * filterTransactions(summary.transactions, { year: 2023, kind: "buy" });
 */
export function filterTransactions(
  transactions: readonly FinanceTransaction[],
  { year, kind, place, asset }: FinanceTransactionFilter,
): FinanceTransaction[] {
  return transactions.filter(
    (item) =>
      (year === undefined || item.date.startsWith(`${year}-`)) &&
      (kind === undefined || item.kind === kind) &&
      (place === undefined || item.place === place) &&
      (asset === undefined || item.asset === asset),
  );
}

/**
 * The transactions in an order: by date, by value (those without one always last), or by kind, place or asset (then
 * newest first).
 *
 * @example
 * sortTransactions(list, { key: "value", direction: "descending" });
 */
export function sortTransactions(
  transactions: readonly FinanceTransaction[],
  { key, direction }: FinanceTransactionSort,
): FinanceTransaction[] {
  const sign = direction === "ascending" ? 1 : -1;
  const newest = (first: FinanceTransaction, second: FinanceTransaction) => second.date.localeCompare(first.date);
  return [...transactions].sort((first, second) => {
    if (key === "date") return sign * first.date.localeCompare(second.date);
    if (key === "value") {
      if (first.valueEur === undefined || second.valueEur === undefined)
        return Number(first.valueEur === undefined) - Number(second.valueEur === undefined) || newest(first, second);
      return sign * compareDecimals(first.valueEur, second.valueEur) || newest(first, second);
    }
    return sign * first[key].localeCompare(second[key]) || newest(first, second);
  });
}

/**
 * What the History's filters offer: the years (newest first), kinds (in their usual order), places and assets
 * (sorted) the transactions have.
 *
 * @example
 * transactionChoices(summary.transactions).years; // [2026, 2025, …]
 */
export function transactionChoices(transactions: readonly FinanceTransaction[]): FinanceTransactionChoices {
  const present = (pick: (item: FinanceTransaction) => string) => [...new Set(transactions.map(pick))].sort();
  return {
    years: present((item) => item.date.slice(0, 4))
      .map(Number)
      .reverse(),
    kinds: KIND_ORDER.filter((kind) => transactions.some((item) => item.kind === kind)),
    places: present((item) => item.place),
    assets: present((item) => item.asset),
  };
}
