import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FinanceOverview } from "@sharadox/micael-pires-web-library/finance-overview";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";
import { valueHoldings } from "@sharadox/micael-pires-web-library/finance-valuation";

afterEach(cleanup);

const PRICES = { bitcoin: "80000", ethereum: "3000", solana: "150", "usd-coin": "0.95" };
const card = (title: string) => screen.getByRole("heading", { name: title }).closest("[data-card]") as HTMLElement;

test("the four figures, the split by kind and by place, and where the prices come from", () => {
  render(
    <FinanceOverview
      locale="en"
      summary={SAMPLE_FINANCE_SUMMARY}
      values={valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, PRICES)}
      prices={{ status: "ready", prices: PRICES, at: Date.UTC(2026, 11, 28, 9, 5) }}
      sample
    />,
  );
  expect(within(card("Sample Data")).getByText(/none of them are yours/)).toBeTruthy();
  expect(within(card("Invested")).getByText("€7,150.00")).toBeTruthy();
  expect(within(card("Value Now")).getByText("€14,311.77")).toBeTruthy();
  expect(within(card("All-Time Result")).getByText("+€7,161.77")).toBeTruthy();
  expect(within(card("Realized")).getByText("+€412.35")).toBeTruthy();
  const kinds = screen.getByRole("table", { name: "By Kind" });
  // Categories read best side by side with their bars: a horizontal chart, so long names never run together.
  expect(
    within(card("By Kind")).getAllByText("Stablecoins")[0]!.closest("[data-orientation='horizontal']"),
  ).toBeTruthy();
  expect(card("By Place").querySelector("[data-orientation='horizontal']")).toBeTruthy();
  expect(within(kinds).getByRole("rowheader", { name: "Crypto" })).toBeTruthy();
  expect(kinds.textContent).toContain("€10,756.00");
  const places = screen.getByRole("table", { name: "By Place" });
  expect(within(places).getAllByRole("rowheader")[0]!.textContent).toBe("Trezor");
  expect(within(card("Prices")).getByText("Prices Updated")).toBeTruthy();
  expect(within(card("Prices")).getByText(/^Prices from /)).toBeTruthy();
  expect(within(card("Prices")).getByText(/about fifty of the largest coins/)).toBeTruthy();
});

test("prices unavailable: the last known ones and their time, or none yet; unpriced holdings counted", () => {
  const view = render(
    <FinanceOverview
      locale="en"
      summary={SAMPLE_FINANCE_SUMMARY}
      values={valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, { bitcoin: "80000" })}
      prices={{ status: "unavailable", prices: { bitcoin: "80000" }, at: 0 }}
    />,
  );
  expect(screen.queryByRole("heading", { name: "Sample Data" })).toBeNull();
  expect(within(card("Prices")).getByText("Prices Unavailable")).toBeTruthy();
  expect(within(card("Prices")).getByText(/^Showing the last known prices, from /)).toBeTruthy();
  expect(screen.getByText("3 holdings have no price yet and are left out of the value.")).toBeTruthy();
  view.rerender(
    <FinanceOverview
      locale="pt"
      summary={SAMPLE_FINANCE_SUMMARY}
      values={valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, {})}
      prices={{ status: "unavailable", prices: {}, at: null }}
    />,
  );
  expect(screen.getByText("Ainda não foi possível ler preços: os valores aparecem quando for possível.")).toBeTruthy();
});

test("while the figures are on their way: every card, its value a skeleton", () => {
  render(<FinanceOverview locale="en" prices={{ status: "loading", prices: {}, at: null }} />);
  for (const title of ["Invested", "Value Now", "All-Time Result", "Realized", "By Kind", "By Place"])
    expect(card(title).querySelector("[role='status'], [aria-hidden='true']")).toBeTruthy();
  expect(within(card("Prices")).getByText("Reading Prices…")).toBeTruthy();
  expect(screen.queryByRole("table")).toBeNull();
});
