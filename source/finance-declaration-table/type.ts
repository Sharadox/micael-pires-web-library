import type { FinanceOpenQuestion, FinanceTaxYear } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceDeclarationTableProperties {
  locale: HealthLocale;
  /** The year whose declaration lines the table lists. */
  year: FinanceTaxYear;
  /** The record's open questions, to name each line's blockers by their titles. */
  openQuestions: readonly FinanceOpenQuestion[];
}
