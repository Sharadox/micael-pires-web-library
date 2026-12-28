import type { FinancePriceState } from "@sharadox/micael-pires-web-library/finance-price/type";
import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { FinanceHoldingValue } from "@sharadox/micael-pires-web-library/finance-valuation/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceOverviewProperties {
  locale: HealthLocale;
  /** The figures; undefined while they are on their way (the cards show, their values as skeletons). */
  summary?: FinanceSummary;
  /** The holdings valued at `prices`. */
  values?: readonly FinanceHoldingValue[];
  prices: FinancePriceState;
  /** Made-up figures: a Sample Data card says so first. */
  sample?: boolean;
}
