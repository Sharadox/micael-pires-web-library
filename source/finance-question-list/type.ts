import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceQuestionListProperties {
  locale: HealthLocale;
  /** The figures; undefined while they are on their way (a skeleton shows). */
  summary?: FinanceSummary;
}
