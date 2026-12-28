import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { FinanceHoldingTable } from "@sharadox/micael-pires-web-library/finance-holding-table";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";
import { valueHoldings } from "@sharadox/micael-pires-web-library/finance-valuation";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const PRICES = { bitcoin: "80000", ethereum: "3000", "usd-coin": "0.95" };

test("one row per holding, with its place, network, quantity, cost, value, result and share; sortable", () => {
  render(
    <FinanceHoldingTable
      locale="en"
      values={valueHoldings(SAMPLE_FINANCE_SUMMARY.holdings, PRICES)}
      platforms={SAMPLE_FINANCE_SUMMARY.platforms}
    />,
  );
  const table = screen.getAllByRole("table", { name: "Holdings" })[0]!;
  const rows = within(table).getAllByRole("row").slice(1);
  expect(rows).toHaveLength(8);
  expect(rows[0]!.textContent).toContain("Trezor");
  expect(rows[0]!.textContent).toContain("Hardware Wallet");
  expect(rows[0]!.textContent).toContain("Bitcoin");
  expect(rows[0]!.textContent).toContain("0.0842");
  expect(rows[0]!.textContent).toContain("+€2,525.50");
  const solana = rows.find((row) => row.textContent!.includes("SOL"))!;
  expect(solana.textContent).toContain("–");
  const etf = rows.find((row) => row.textContent!.includes("VWCE"))!;
  expect(etf.textContent).toContain("Last known on Dec 24, 2026");
  fireEvent.click(within(table).getByRole("button", { name: /Value/ }));
  const sorted = within(screen.getAllByRole("table", { name: "Holdings" })[0]!)
    .getAllByRole("row")
    .slice(1);
  expect(sorted[0]!.textContent).not.toBe(rows[0]!.textContent);
  for (const name of ["Asset", "Place", "Network", "Quantity", "Cost", "Result", "Share"])
    fireEvent.click(within(table).getByRole("button", { name: new RegExp(name) }));
});

test("skeleton rows while on their way; nothing held", () => {
  const view = render(<FinanceHoldingTable locale="pt" />);
  expect(screen.getAllByRole("table", { name: "Posições" })[0]!.getAttribute("aria-busy")).toBe("true");
  view.rerender(<FinanceHoldingTable locale="pt" values={[]} platforms={[]} />);
  expect(screen.getByRole("heading", { name: "Sem Posições" })).toBeTruthy();
});
