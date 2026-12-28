import { expect, test, vi } from "vitest";
import {
  PRICE_PADDING_IDS,
  PRICE_WAIT_MILLISECONDS,
  browserFinancePrices,
  createFinancePriceSource,
} from "@sharadox/micael-pires-web-library/finance-price";

const answer = (body: unknown, ok = true) =>
  Promise.resolve({ ok, json: () => Promise.resolve(body) } as unknown as Response);

test("about fifty large coins are always asked for with the holdings, sorted, so a request singles nothing out", async () => {
  expect(PRICE_PADDING_IDS.length).toBeGreaterThanOrEqual(48);
  expect(new Set(PRICE_PADDING_IDS).size).toBe(PRICE_PADDING_IDS.length);
  const fetch = vi.fn(() => answer({ bitcoin: { eur: 80000.5 }, "some-small-coin": { eur: 1.2e-7 } }));
  const source = createFinancePriceSource({ fetch, now: () => 1_000_000 });
  const state = await source.read(["some-small-coin", "bitcoin"]);
  expect(fetch).toHaveBeenCalledTimes(1);
  const [address, options] = fetch.mock.calls[0]! as unknown as [string, RequestInit];
  const url = new URL(address);
  expect(url.origin + url.pathname).toBe("https://api.coingecko.com/api/v3/simple/price");
  expect(url.searchParams.get("vs_currencies")).toBe("eur");
  const ids = url.searchParams.get("ids")!.split(",");
  expect(ids).toEqual([...new Set([...PRICE_PADDING_IDS, "some-small-coin"])].sort());
  expect(options).toMatchObject({ credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" });
  expect(state).toEqual({
    status: "ready",
    prices: { bitcoin: "80000.5", "some-small-coin": "1.2e-7" },
    at: 1_000_000,
  });
});

test("one request a minute at most; in between, and while one is on its way, the same answer", async () => {
  let time = 0;
  const fetch = vi.fn(() => answer({ bitcoin: { eur: 1 }, ethereum: { eur: "not a number" }, solana: {} }));
  const source = createFinancePriceSource({ fetch, now: () => time });
  const [first, second] = await Promise.all([source.read(["bitcoin"]), source.read(["bitcoin"])]);
  expect(first).toBe(second);
  expect(first.prices).toEqual({ bitcoin: "1" });
  time = PRICE_WAIT_MILLISECONDS - 1;
  expect(await source.read(["bitcoin"])).toBe(first);
  expect(fetch).toHaveBeenCalledTimes(1);
  time = PRICE_WAIT_MILLISECONDS;
  await source.read(["bitcoin"]);
  expect(fetch).toHaveBeenCalledTimes(2);
});

test("when prices can't be read: Prices Unavailable, with the last known values and their time", async () => {
  let time = 0;
  const fetch = vi
    .fn<() => Promise<Response>>()
    .mockImplementationOnce(() => answer({ bitcoin: { eur: 80000 } }))
    .mockImplementationOnce(() => answer({}, false))
    .mockImplementationOnce(() => Promise.reject(new TypeError("offline")))
    .mockImplementationOnce(() => answer("nonsense"))
    .mockImplementationOnce(() => answer({ ethereum: { eur: 3000 } }));
  const source = createFinancePriceSource({ fetch, now: () => time });
  expect(await source.read([])).toEqual({ status: "ready", prices: { bitcoin: "80000" }, at: 0 });
  for (const step of [1, 2, 3]) {
    time = step * PRICE_WAIT_MILLISECONDS;
    expect(await source.read([])).toEqual({ status: "unavailable", prices: { bitcoin: "80000" }, at: 0 });
  }
  time = 4 * PRICE_WAIT_MILLISECONDS;
  expect(await source.read([])).toEqual({
    status: "ready",
    prices: { bitcoin: "80000", ethereum: "3000" },
    at: 4 * PRICE_WAIT_MILLISECONDS,
  });
});

test("never asked yet: no prices; the browser's own source uses the platform's fetch and clock", async () => {
  const source = createFinancePriceSource({ fetch: () => Promise.reject(new Error("offline")) });
  expect(source.current()).toEqual({ status: "loading", prices: {}, at: null });
  expect(await source.read([])).toEqual({ status: "unavailable", prices: {}, at: null });
  const fetch = vi.fn(() => answer({ bitcoin: { eur: 2 } }));
  vi.stubGlobal("fetch", fetch);
  expect((await browserFinancePrices.read(["bitcoin"])).prices).toEqual({ bitcoin: "2" });
  expect(browserFinancePrices.current().prices).toEqual({ bitcoin: "2" });
  vi.unstubAllGlobals();
});
