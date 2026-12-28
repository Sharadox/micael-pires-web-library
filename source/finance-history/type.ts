import type { FinanceTransaction } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceHistoryProperties {
  locale: HealthLocale;
  /** Every transaction; undefined while they are on their way (skeleton rows, filters accepting nothing). */
  transactions?: readonly FinanceTransaction[];
}
