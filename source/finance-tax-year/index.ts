import { createMoney } from "@sharadox/money-web-library/money";
import { percentageOf } from "@sharadox/money-web-library/percentage-of";
import { centsOf } from "@sharadox/micael-pires-web-library/finance-decimal";
import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { FinanceTaxYearView } from "@sharadox/micael-pires-web-library/finance-tax-year/type";

/** Portugal's autonomous rate on category G gains, in basis points (CIRS article 72, n.º 1, alínea c)). */
const AUTONOMOUS_RATE = 2800;

/**
 * Portugal's tax years, newest first, each with its status and declaration lines as the export gives them, its
 * filing window (the Modelo 3 is filed from 1 April to 30 June of the next year, CIRS article 60), whether that window
 * closed before the export ran (`late`: still declarable, late) or the year isn't over (`inProgress`), its nets, and
 * an estimate at the 28% rate on the positive nets. An estimate, not tax advice.
 *
 * @example
 * taxYearViews(summary).filter((year) => year.late);
 */
export function taxYearViews(summary: FinanceSummary): FinanceTaxYearView[] {
  const today = summary.generatedAt.slice(0, 10);
  const current = Number(today.slice(0, 4));
  const tax = (cents: number) => (cents > 0 ? percentageOf(createMoney(cents, "EUR"), AUTONOMOUS_RATE).amount : 0);
  return [...summary.taxYears]
    .sort((first, second) => second.year - first.year)
    .map((year) => {
      const cryptoNetCents = centsOf(year.crypto.taxableGainEur) - centsOf(year.crypto.lossEur);
      const stocksNetCents = centsOf(year.stocks.gainEur) - centsOf(year.stocks.lossEur);
      const filingUntil = `${year.year + 1}-06-30`;
      return {
        ...year,
        inProgress: year.year >= current,
        late: year.status !== "nothing-to-declare" && today > filingUntil,
        filingFrom: `${year.year + 1}-04-01`,
        filingUntil,
        cryptoNetCents,
        stocksNetCents,
        estimateCents: tax(cryptoNetCents) + tax(stocksNetCents),
      };
    });
}
