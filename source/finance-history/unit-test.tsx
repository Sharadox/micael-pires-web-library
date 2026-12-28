import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { FinanceHistory } from "@sharadox/micael-pires-web-library/finance-history";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const table = () => screen.getAllByRole("table", { name: "Transactions" })[0]!;
const rows = () => within(table()).getAllByRole("row").slice(1);
const choose = (label: string, option: string) => {
  fireEvent.click(screen.getByRole("combobox", { name: label }));
  fireEvent.click(screen.getByRole("option", { name: option }));
};

test("newest first, twenty to a page, with the pages to move through", () => {
  render(<FinanceHistory locale="en" transactions={SAMPLE_FINANCE_SUMMARY.transactions} />);
  expect(screen.getByText("79 transactions")).toBeTruthy();
  expect(rows()).toHaveLength(20);
  expect(rows()[0]!.textContent).toContain("Dec 2, 2026");
  expect(screen.getByText("Page 1 of 4")).toBeTruthy();
  expect((screen.getByRole("button", { name: "Previous Page" }) as HTMLButtonElement).disabled).toBe(true);
  for (let step = 0; step < 3; step += 1) fireEvent.click(screen.getByRole("button", { name: "Next Page" }));
  expect(screen.getByText("Page 4 of 4")).toBeTruthy();
  expect(rows()).toHaveLength(19);
  expect((screen.getByRole("button", { name: "Next Page" }) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(screen.getByRole("button", { name: "Previous Page" }));
  expect(screen.getByText("Page 3 of 4")).toBeTruthy();
});

test("filters by year, kind, place and asset; clearing shows everything again", () => {
  render(<FinanceHistory locale="en" transactions={SAMPLE_FINANCE_SUMMARY.transactions} />);
  choose("Year", "2023");
  expect(screen.getByText("6 transactions")).toBeTruthy();
  choose("Kind", "Buy");
  expect(rows()).toHaveLength(1);
  expect(rows()[0]!.textContent).toContain("Oct 3, 2023");
  choose("Place", "Binance");
  expect(screen.getByRole("heading", { name: "No Transactions Match" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Clear Filters" }));
  expect(screen.getByText("79 transactions")).toBeTruthy();
  choose("Asset", "BTC");
  expect(screen.getByText("6 transactions")).toBeTruthy();
  expect(rows().some((row) => row.textContent!.includes("To Trezor"))).toBe(true);
  choose("Asset", "All");
  choose("Kind", "Swap");
  expect(rows()[0]!.textContent).toContain("For 9 SOL");
  choose("Kind", "All");
  choose("Place", "All");
  choose("Year", "All");
  expect(screen.queryByRole("button", { name: "Clear Filters" })).toBeNull();
});

test("sorts every page together, by the column chosen", () => {
  render(<FinanceHistory locale="en" transactions={SAMPLE_FINANCE_SUMMARY.transactions} />);
  fireEvent.click(within(table()).getByRole("button", { name: /Value/ }));
  expect(rows()[0]!.textContent).toContain("-€48.60");
  fireEvent.click(within(table()).getByRole("button", { name: /Value/ }));
  expect(rows()[0]!.textContent).toContain("€2,200.00");
  fireEvent.click(within(table()).getByRole("button", { name: /Asset/ }));
  expect(rows()[0]!.textContent).toContain("ASML");
});

test("while on its way: skeleton rows and filters that accept nothing", () => {
  render(<FinanceHistory locale="pt" />);
  expect(screen.getAllByRole("table", { name: "Transações" })[0]!.getAttribute("aria-busy")).toBe("true");
  expect((screen.getByRole("combobox", { name: "Ano" }) as HTMLButtonElement).disabled).toBe(true);
});

test("a swap's other side, with or without its quantity", () => {
  render(
    <FinanceHistory
      locale="en"
      transactions={[
        {
          id: "a",
          date: "2024-01-02",
          kind: "swap",
          place: "kraken",
          asset: "ETH",
          quantity: "1",
          counterpart: { asset: "SOL" },
        },
      ]}
    />,
  );
  expect(rows()[0]!.textContent).toContain("SOL");
  expect(screen.queryByRole("navigation", { name: "Pages" })).toBeNull();
});
