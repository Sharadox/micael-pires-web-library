import type { FinanceOpenQuestion, FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";

/**
 * The record's open questions in the order to read them: dated ones newest first, then the undated by identifier
 * (the same order in every language).
 *
 * @example
 * listOpenQuestions(summary)[0].identifier; // "sol-origin"
 */
export function listOpenQuestions(summary: FinanceSummary): FinanceOpenQuestion[] {
  return [...summary.openQuestions].sort((first, second) => {
    if (first.date && second.date) return second.date.localeCompare(first.date);
    if (first.date || second.date) return first.date ? -1 : 1;
    return first.identifier.localeCompare(second.identifier);
  });
}
