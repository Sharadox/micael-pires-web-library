import type { ReactNode } from "react";
import type { FinancePriceSource } from "@sharadox/micael-pires-web-library/finance-price/type";
import type { FinanceSource } from "@sharadox/micael-pires-web-library/finance-source/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinancePageProperties {
  locale: HealthLocale;
  /** Where the figures come from: `folderFinanceSource(…)` with the unlocked keys, or `sampleFinanceSource`. */
  source: FinanceSource;
  /** The site's way to unlock the account's keys, shown when the source is locked. */
  unlock?: ReactNode;
  /** Where crypto prices come from: `browserFinancePrices` (CoinGecko, from the browser) unless told. */
  prices?: FinancePriceSource;
}
