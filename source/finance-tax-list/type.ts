import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceTaxListProperties {
  locale: HealthLocale;
  /** The figures; undefined while they are on their way (the rules show, the years as a skeleton). */
  summary?: FinanceSummary;
}
