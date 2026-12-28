import { createMoney } from "@sharadox/money-web-library/money";
import { percentageOf } from "@sharadox/money-web-library/percentage-of";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { FinanceTaxYearView } from "@sharadox/micael-pires-web-library/finance-tax-year/type";

/** Portugal's autonomous rate on category G gains, in basis points. */
const AUTONOMOUS_RATE = 2800;

/**
 * Portugal's tax years, newest first (category G: crypto held under 365 days is taxable at 28% or by aggregation,
 * held 365 days or more is exempt but still declared in Annex G1; shares and dividends), each with its state, its
 * nets, what isn't declared yet, and an estimate at the 28% rate on the positive nets. An estimate, not tax advice.
 *
 * @example
 * taxYearViews(summary).find((year) => year.status === "not-declared");
 */
export function taxYearViews(summary: FinanceSummary): FinanceTaxYearView[] {
  const current = Number(summary.recordUntil.slice(0, 4));
  const tax = (cents: number) => (cents > 0 ? percentageOf(createMoney(cents, "EUR"), AUTONOMOUS_RATE).amount : 0);
  return [...summary.taxYears]
    .sort((first, second) => second.year - first.year)
    .map((year) => {
      const cryptoNetCents = centsOf(year.crypto.taxableGainEur) - centsOf(year.crypto.lossEur);
      const stocksNetCents = centsOf(year.stocks.gainEur) - centsOf(year.stocks.lossEur);
      const undeclaredCents = year.undeclared.reduce((sum, item) => sum + centsOf(item.amountEur), 0);
      const status =
        year.year >= current
          ? ("in-progress" as const)
          : year.declared && year.undeclared.length === 0
            ? ("declared" as const)
            : ("not-declared" as const);
      return {
        ...year,
        status,
        cryptoNetCents,
        stocksNetCents,
        undeclaredCents,
        estimateCents: tax(cryptoNetCents) + tax(stocksNetCents),
      };
    });
}
