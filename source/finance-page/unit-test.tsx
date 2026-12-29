import { act, cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { FinancePage } from "@sharadox/micael-pires-web-library/finance-page";
import { sampleFinanceSource } from "@sharadox/micael-pires-web-library/finance-sample-source";
import type { FinancePriceSource } from "@sharadox/micael-pires-web-library/finance-price/type";
import type { FinanceLoad, FinanceSource } from "@sharadox/micael-pires-web-library/finance-source/type";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const PRICES = { bitcoin: "80000", ethereum: "3000", solana: "150", "usd-coin": "0.95" };
const prices = (): FinancePriceSource & { read: ReturnType<typeof vi.fn> } => {
  const state = { status: "ready" as const, prices: PRICES, at: Date.UTC(2026, 11, 28, 9) };
  return { read: vi.fn(() => Promise.resolve(state)), current: () => ({ status: "loading", prices: {}, at: null }) };
};
const card = (title: string) => screen.getByRole("heading", { name: title }).closest("[data-card]") as HTMLElement;

test("the sample: every section with its sentence and a Sample Data badge, valued at the prices read", async () => {
  const price = prices();
  render(<FinancePage locale="en" source={sampleFinanceSource} prices={price} />);
  expect(screen.getByRole("heading", { level: 1, name: "Finance" })).toBeTruthy();
  const menu = screen.getByRole("navigation", { name: "On This Page" });
  expect(
    within(menu)
      .getAllByRole("link")
      .map((link) => link.textContent),
  ).toEqual(["Overview", "Holdings", "History", "Taxes", "Open Questions"]);
  await act(async () => {});
  expect(price.read).toHaveBeenCalledWith(["bitcoin", "ethereum", "solana", "usd-coin"]);
  expect(within(card("Value Now")).getByText("€14,311.77")).toBeTruthy();
  expect(screen.getAllByText("Sample Data").length).toBeGreaterThanOrEqual(6);
  expect(screen.queryByText("End-to-End Encrypted")).toBeNull();
  expect(screen.getAllByRole("table", { name: "Holdings" }).length).toBeGreaterThan(0);
  expect(screen.getByText("79 transactions")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "2023" })).toBeTruthy();
  expect(screen.getByRole("heading", { name: "USDT Sent to a Place Not in the Record" })).toBeTruthy();
});

test("the owner's figures carry the End-to-End Encrypted badge; while on their way, every card shows", async () => {
  let finish: (load: FinanceLoad) => void = () => {};
  const source: FinanceSource = { load: () => new Promise((resolve) => (finish = resolve)) };
  render(<FinancePage locale="pt" source={source} prices={prices()} />);
  expect(screen.getByRole("heading", { name: "Valor Agora" })).toBeTruthy();
  expect((screen.getByRole("combobox", { name: "Ano" }) as HTMLButtonElement).disabled).toBe(true);
  expect(screen.getAllByText("Encriptado de Ponta a Ponta").length).toBeGreaterThanOrEqual(5);
  await act(async () => finish({ state: "ready", summary: SAMPLE_FINANCE_SUMMARY }));
  expect((screen.getByRole("combobox", { name: "Ano" }) as HTMLButtonElement).disabled).toBe(false);
  expect(screen.queryByText("Dados de Exemplo")).toBeNull();
});

test("locked, with the site's unlock action; empty; unreadable", async () => {
  const at = (load: () => Promise<FinanceLoad>) => ({ load }) satisfies FinanceSource;
  const view = render(
    <FinancePage
      locale="en"
      source={at(() => Promise.resolve({ state: "locked" }))}
      unlock={<button type="button">Unlock</button>}
      prices={prices()}
    />,
  );
  await act(async () => {});
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Unlock" })).toBeTruthy();
  expect(screen.queryByRole("navigation", { name: "On This Page" })).toBeNull();
  view.rerender(<FinancePage locale="en" source={at(() => Promise.resolve({ state: "empty" }))} prices={prices()} />);
  await act(async () => {});
  expect(screen.getByRole("heading", { name: "Nothing Imported Yet" })).toBeTruthy();
  view.rerender(<FinancePage locale="en" source={at(() => Promise.reject(new Error("refused")))} prices={prices()} />);
  await act(async () => {});
  expect(screen.getByRole("heading", { name: "Your Figures Can't Be Read" })).toBeTruthy();
});

test("a source changing while the first is on its way never shows the first's answer", async () => {
  let finish: (load: FinanceLoad) => void = () => {};
  const slow: FinanceSource = { load: () => new Promise((resolve) => (finish = resolve)) };
  const view = render(<FinancePage locale="en" source={slow} prices={prices()} />);
  view.rerender(
    <FinancePage locale="en" source={{ load: () => Promise.resolve({ state: "empty" }) }} prices={prices()} />,
  );
  await act(async () => {});
  await act(async () => finish({ state: "locked" }));
  expect(screen.getByRole("heading", { name: "Nothing Imported Yet" })).toBeTruthy();
  view.unmount();
});

test("the browser's own price source by default; holdings without live prices ask for none", async () => {
  const fetch = vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve({}) } as Response));
  vi.stubGlobal("fetch", fetch);
  const summary = { ...SAMPLE_FINANCE_SUMMARY, holdings: SAMPLE_FINANCE_SUMMARY.holdings.slice(5) };
  render(<FinancePage locale="en" source={{ load: () => Promise.resolve({ state: "ready", summary }) }} />);
  await act(async () => {});
  expect(fetch).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
});
