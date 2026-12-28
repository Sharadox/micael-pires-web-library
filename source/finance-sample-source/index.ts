import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";
import type { FinanceSource } from "@sharadox/micael-pires-web-library/finance-source/type";

/**
 * The made-up figures (`SAMPLE_FINANCE_SUMMARY`) as a Finance source, for development: marked `sample`, so the area
 * labels everything "Sample Data".
 *
 * @example
 * <FinancePage locale="en" source={sampleFinanceSource} />
 */
export const sampleFinanceSource: FinanceSource = {
  sample: true,
  load: () => Promise.resolve({ state: "ready", summary: SAMPLE_FINANCE_SUMMARY }),
};
