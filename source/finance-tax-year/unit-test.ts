import { expect, test } from "vitest";
import { taxYearViews } from "@sharadox/micael-pires-web-library/finance-tax-year";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

test("newest year first, each with its status, when it is declared, and an estimate at the 28% rate", () => {
  const views = taxYearViews(SAMPLE_FINANCE_SUMMARY);
  expect(views.map((view) => [view.year, view.status, view.inProgress, view.late])).toEqual([
    [2026, "ready", true, false],
    [2025, "ready", false, true],
    [2024, "ready", false, true],
    [2023, "blocked", false, true],
    [2022, "nothing-to-declare", false, false],
    [2021, "nothing-to-declare", false, false],
  ]);
  const year2023 = views.find((view) => view.year === 2023)!;
  expect(year2023).toMatchObject({
    cryptoNetCents: 18520,
    estimateCents: 5186,
    filingFrom: "2024-04-01",
    filingUntil: "2024-06-30",
  });
  const year2022 = views.find((view) => view.year === 2022)!;
  expect(year2022).toMatchObject({ cryptoNetCents: -21030, estimateCents: 0 });
});

test("shares count at the same rate; a year whose window is still open isn't late", () => {
  const [view] = taxYearViews({
    ...SAMPLE_FINANCE_SUMMARY,
    generatedAt: "2025-05-10T08:00:00.000Z",
    taxYears: [
      {
        year: 2024,
        crypto: { exemptGainEur: "100", taxableGainEur: "0", lossEur: "0", sales: 1 },
        stocks: { gainEur: "50", lossEur: "10", dividendsEur: "0", withheldTaxEur: "0", sales: 1 },
        status: "nothing-to-declare",
        declaration: [],
      },
    ],
  });
  expect(view).toMatchObject({ inProgress: false, late: false, estimateCents: 1120, stocksNetCents: 4000 });
});
