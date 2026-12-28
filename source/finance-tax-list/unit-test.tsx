import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FinanceTaxList } from "@sharadox/micael-pires-web-library/finance-tax-list";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

afterEach(cleanup);

const card = (title: string) => screen.getByRole("heading", { name: title }).closest("[data-card]") as HTMLElement;

test("the rules in short, then each year newest first with its state and what isn't declared", () => {
  render(<FinanceTaxList locale="en" summary={SAMPLE_FINANCE_SUMMARY} />);
  expect(within(card("How Portugal Taxes These")).getByText(/Annex G1/)).toBeTruthy();
  expect(within(card("How Portugal Taxes These")).getByText(/talk to an accountant/)).toBeTruthy();
  const years = screen.getAllByRole("heading").map((heading) => heading.textContent);
  expect(years.filter((text) => /^\d{4}$/.test(text!))).toEqual(["2026", "2025", "2024", "2023", "2022", "2021"]);
  expect(within(card("2026")).getByText("Year in Progress")).toBeTruthy();
  expect(within(card("2024")).getByText("Declared")).toBeTruthy();
  const late = card("2023");
  expect(within(late).getAllByText("Not Declared Yet").length).toBeGreaterThanOrEqual(1);
  expect(within(late).getByText(/less than 365 days after it was bought/)).toBeTruthy();
  expect(within(late).getAllByText("€185.20").length).toBeGreaterThanOrEqual(2);
  expect(within(late).getByText("€51.86")).toBeTruthy();
  expect(within(card("2024")).getByText("€18.40")).toBeTruthy();
});

test("no years yet; and while on its way", () => {
  const view = render(<FinanceTaxList locale="pt" summary={{ ...SAMPLE_FINANCE_SUMMARY, taxYears: [] }} />);
  expect(screen.getByText("Ainda não há anos fiscais no registo.")).toBeTruthy();
  view.rerender(<FinanceTaxList locale="pt" />);
  expect(screen.getByRole("heading", { name: "Como Portugal Tributa Isto" })).toBeTruthy();
  expect(screen.getByRole("status")).toBeTruthy();
});
