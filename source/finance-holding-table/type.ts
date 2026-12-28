import type { FinancePlatform } from "@sharadox/micael-pires-web-library/finance-summary/type";
import type { FinanceHoldingValue } from "@sharadox/micael-pires-web-library/finance-valuation/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceHoldingTableProperties {
  locale: HealthLocale;
  /** The holdings valued; undefined while they are on their way (skeleton rows show). */
  values?: readonly FinanceHoldingValue[];
  /** The places, for the kind of each (an exchange, a hardware wallet…). */
  platforms?: readonly FinancePlatform[];
}
