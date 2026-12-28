import { expect, test } from "vitest";
import { taxYearViews } from "@sharadox/micael-pires-web-library/finance-tax-year";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

test("newest year first, each with its state, what isn't declared, and an estimate at the 28% rate", () => {
  const views = taxYearViews(SAMPLE_FINANCE_SUMMARY);
  expect(views.map((view) => [view.year, view.status])).toEqual([
    [2026, "in-progress"],
    [2025, "declared"],
    [2024, "declared"],
    [2023, "not-declared"],
    [2022, "declared"],
    [2021, "declared"],
  ]);
  const year2023 = views.find((view) => view.year === 2023)!;
  expect(year2023).toMatchObject({ undeclaredCents: 18520, cryptoNetCents: 18520, estimateCents: 5186 });
  const year2022 = views.find((view) => view.year === 2022)!;
  expect(year2022).toMatchObject({ cryptoNetCents: -21030, estimateCents: 0, undeclaredCents: 0 });
});

test("shares count at the same rate; a year with undeclared items is never declared", () => {
  const [view] = taxYearViews({
    ...SAMPLE_FINANCE_SUMMARY,
    taxYears: [
      {
        year: 2024,
        crypto: { exemptGainEur: "100", taxableGainEur: "0", lossEur: "0", sales: 1 },
        stocks: { gainEur: "50", lossEur: "10", dividendsEur: "0", withheldTaxEur: "0", sales: 1 },
        undeclared: [{ description: "Exempt crypto gain, still declared in Annex G1.", amountEur: "100" }],
        declared: true,
      },
    ],
  });
  expect(view).toMatchObject({ status: "not-declared", estimateCents: 1120, stocksNetCents: 4000 });
});
