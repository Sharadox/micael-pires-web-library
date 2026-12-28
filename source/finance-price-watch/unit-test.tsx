import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { PRICE_WAIT_MILLISECONDS } from "@sharadox/micael-pires-web-library/finance-price";
import type { FinancePriceSource, FinancePriceState } from "@sharadox/micael-pires-web-library/finance-price/type";
import { useFinancePrices } from "@sharadox/micael-pires-web-library/finance-price-watch";

afterEach(() => vi.useRealTimers());

const source = () => {
  let state: FinancePriceState = { status: "loading", prices: {}, at: null };
  const read = vi.fn(async (ids: readonly string[]) => {
    state = { status: "ready", prices: Object.fromEntries(ids.map((id) => [id, "1"])), at: read.mock.calls.length };
    return state;
  });
  return { read, current: () => state } satisfies FinancePriceSource;
};

test("nothing is asked until there are ids; then at once and every minute, until it is gone", async () => {
  vi.useFakeTimers();
  const prices = source();
  const view = renderHook(({ ids }) => useFinancePrices(prices, ids), {
    initialProps: { ids: undefined as readonly string[] | undefined },
  });
  expect(view.result.current.status).toBe("loading");
  expect(prices.read).not.toHaveBeenCalled();
  view.rerender({ ids: ["bitcoin"] });
  await act(async () => {});
  expect(view.result.current).toEqual({ status: "ready", prices: { bitcoin: "1" }, at: 1 });
  await act(async () => vi.advanceTimersByTime(PRICE_WAIT_MILLISECONDS));
  expect(prices.read).toHaveBeenCalledTimes(2);
  expect(view.result.current.at).toBe(2);
  view.rerender({ ids: ["bitcoin"] });
  await act(async () => {});
  expect(prices.read).toHaveBeenCalledTimes(2);
  view.unmount();
  await act(async () => vi.advanceTimersByTime(PRICE_WAIT_MILLISECONDS * 2));
  expect(prices.read).toHaveBeenCalledTimes(2);
});

test("an answer arriving after it is gone is dropped", async () => {
  let finish: (state: FinancePriceState) => void = () => {};
  const prices: FinancePriceSource = {
    read: () => new Promise((resolve) => (finish = resolve)),
    current: () => ({ status: "loading", prices: {}, at: null }),
  };
  const view = renderHook(() => useFinancePrices(prices, ["bitcoin"]));
  view.unmount();
  await act(async () => finish({ status: "ready", prices: { bitcoin: "2" }, at: 5 }));
  expect(view.result.current.status).toBe("loading");
});
