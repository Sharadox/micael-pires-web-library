import type {
  FinancePriceSource,
  FinancePriceSourceOptions,
  FinancePriceState,
} from "@sharadox/micael-pires-web-library/finance-price/type";

const ADDRESS = "https://api.coingecko.com/api/v3/simple/price";

/** The least time between two requests: CoinGecko's free public endpoint is asked at most once a minute. */
export const PRICE_WAIT_MILLISECONDS = 60_000;

/**
 * About fifty of the largest coins by market value (CoinGecko ids), always asked for together with the holdings'
 * own, so a request never singles out what the owner holds.
 */
export const PRICE_PADDING_IDS: readonly string[] = [
  "aave",
  "algorand",
  "aptos",
  "arbitrum",
  "avalanche-2",
  "binancecoin",
  "bitcoin",
  "bitcoin-cash",
  "bittensor",
  "cardano",
  "chainlink",
  "cosmos",
  "crypto-com-chain",
  "dai",
  "dogecoin",
  "ethena-usde",
  "ethereum",
  "ethereum-classic",
  "filecoin",
  "hedera-hashgraph",
  "hyperliquid",
  "injective-protocol",
  "internet-computer",
  "kaspa",
  "leo-token",
  "litecoin",
  "mantle",
  "monero",
  "near",
  "okb",
  "optimism",
  "pepe",
  "polkadot",
  "polygon-ecosystem-token",
  "render-token",
  "ripple",
  "shiba-inu",
  "solana",
  "stacks",
  "staked-ether",
  "stellar",
  "sui",
  "tether",
  "the-graph",
  "the-open-network",
  "tron",
  "uniswap",
  "usd-coin",
  "vechain",
  "wrapped-bitcoin",
];

/** The euro prices in an answer, as decimal texts; anything else in it is left out. */
const readPrices = (body: unknown): Record<string, string> => {
  if (body === null || typeof body !== "object") throw new TypeError("not a price list");
  const prices: Record<string, string> = {};
  for (const [id, value] of Object.entries(body as Record<string, { eur?: unknown }>)) {
    const euros = value?.eur;
    if (typeof euros === "number" && Number.isFinite(euros) && euros >= 0) prices[id] = String(euros);
  }
  return prices;
};

/**
 * A crypto price source over CoinGecko's free public simple-price endpoint, fetched by the browser (no key, no
 * cookies, no referrer). Every request asks for `PRICE_PADDING_IDS` with the holdings' ids, sorted, at most once a
 * minute (a read in between, or while one is on its way, gets the same answer). The prices stay in memory only; when
 * a request fails the state is `unavailable` with the last known prices and their time.
 *
 * @example
 * const prices = createFinancePriceSource();
 * const { status, prices: euros, at } = await prices.read(["bitcoin"]);
 */
export function createFinancePriceSource({
  fetch: given,
  now = Date.now,
}: FinancePriceSourceOptions = {}): FinancePriceSource {
  let state: FinancePriceState = { status: "loading", prices: {}, at: null };
  let asked: number | undefined;
  let pending: Promise<FinancePriceState> | undefined;
  const request = async (ids: readonly string[]) => {
    const all = [...new Set([...PRICE_PADDING_IDS, ...ids])].sort();
    const address = `${ADDRESS}?ids=${all.map(encodeURIComponent).join(",")}&vs_currencies=eur`;
    try {
      const response = await (given ?? globalThis.fetch)(address, {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        cache: "no-store",
      });
      if (!response.ok) throw new Error("prices unavailable");
      const prices = readPrices(await response.json());
      state = { status: "ready", prices: { ...state.prices, ...prices }, at: now() };
    } catch {
      state = { ...state, status: "unavailable" };
    }
    pending = undefined;
    return state;
  };
  return {
    current: () => state,
    read: (ids) => {
      if (pending) return pending;
      if (asked !== undefined && now() - asked < PRICE_WAIT_MILLISECONDS) return Promise.resolve(state);
      asked = now();
      pending = request(ids);
      return pending;
    },
  };
}

/**
 * The browser's one price source, shared by every page of the Finance area, so moving between pages never asks
 * again within the minute.
 *
 * @example
 * await browserFinancePrices.read(["bitcoin"]);
 */
export const browserFinancePrices: FinancePriceSource = createFinancePriceSource();
