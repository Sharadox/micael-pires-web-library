import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { FinanceTaxList } from "@sharadox/micael-pires-web-library/finance-tax-list";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const card = (title: string) => screen.getByRole("heading", { name: title }).closest("[data-card]") as HTMLElement;

test("the rules in short with the calm late note, then each year newest first with its status and its lines", () => {
  render(<FinanceTaxList locale="en" summary={SAMPLE_FINANCE_SUMMARY} />);
  const rules = card("How Portugal Taxes These");
  expect(within(rules).getByText(/Annex G1, table 7/)).toBeTruthy();
  expect(within(rules).getByText(/dividends in 8A with the tax withheld abroad/)).toBeTruthy();
  expect(within(rules).getByText(/an accountant confirms each one/)).toBeTruthy();
  expect(within(rules).getByText(/Past years can still be declared, late/)).toBeTruthy();
  const years = screen.getAllByRole("heading").map((heading) => heading.textContent);
  expect(years.filter((text) => /^\d{4}$/.test(text!))).toEqual(["2026", "2025", "2024", "2023", "2022", "2021"]);
  expect(within(card("2026")).getByText("Ready to Declare")).toBeTruthy();
  expect(
    within(card("2026")).getByText(/The year isn't over yet: declared from Apr 1, 2027 to Jun 30, 2027/),
  ).toBeTruthy();
  const blocked = card("2023");
  expect(within(blocked).getByText("Waiting on Questions")).toBeTruthy();
  expect(within(blocked).getByText(/Its filing time ended on Jun 30, 2024; it can still be declared/)).toBeTruthy();
  expect(within(blocked).getAllByRole("table", { name: "Declaration Lines for 2023" }).length).toBeGreaterThan(0);
  expect(within(blocked).getAllByText("€51.86").length).toBeGreaterThanOrEqual(1);
  expect(within(card("2022")).getAllByText(/Your Kraken account, an account abroad/).length).toBeGreaterThan(0);
  expect(within(card("2024")).getAllByText(/eToro account statement 2024/).length).toBeGreaterThan(0);
});

test("a year with nothing to declare says so, without a table", () => {
  const [oldest, ...rest] = SAMPLE_FINANCE_SUMMARY.taxYears;
  render(
    <FinanceTaxList
      locale="en"
      summary={{
        ...SAMPLE_FINANCE_SUMMARY,
        taxYears: [{ ...oldest!, status: "nothing-to-declare", declaration: [] }, ...rest],
      }}
    />,
  );
  const nothing = card("2021");
  expect(within(nothing).getByText("Nothing to Declare")).toBeTruthy();
  expect(within(nothing).getByText("Nothing from your record goes in this year's declaration.")).toBeTruthy();
  expect(within(nothing).queryByRole("table")).toBeNull();
});

test("a year whose filing window is still open says when", () => {
  render(
    <FinanceTaxList locale="en" summary={{ ...SAMPLE_FINANCE_SUMMARY, generatedAt: "2025-05-10T08:00:00.000Z" }} />,
  );
  expect(within(card("2024")).getByText("Declared from Apr 1, 2025 to Jun 30, 2025, from your record.")).toBeTruthy();
  expect(within(card("How Portugal Taxes These")).getByText(/Past years can still be declared/)).toBeTruthy();
});

test("no years yet; and while on its way", () => {
  const view = render(<FinanceTaxList locale="pt" summary={{ ...SAMPLE_FINANCE_SUMMARY, taxYears: [] }} />);
  expect(screen.getByText("Ainda não há anos fiscais no registo.")).toBeTruthy();
  view.rerender(<FinanceTaxList locale="pt" />);
  expect(screen.getByRole("heading", { name: "Como Portugal Tributa Isto" })).toBeTruthy();
  expect(screen.getByRole("status")).toBeTruthy();
});
