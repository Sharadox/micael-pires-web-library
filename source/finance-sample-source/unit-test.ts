import { expect, test } from "vitest";
import { sampleFinanceSource } from "@sharadox/micael-pires-web-library/finance-sample-source";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";
import { checkFinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary-check";

test("made-up figures, marked as a sample, that pass the summary's own checks", async () => {
  expect(sampleFinanceSource.sample).toBe(true);
  expect(await sampleFinanceSource.load()).toEqual({ state: "ready", summary: SAMPLE_FINANCE_SUMMARY });
  expect(() => checkFinanceSummary(SAMPLE_FINANCE_SUMMARY)).not.toThrow();
});
