/**
 * The crypto prices the browser knows: `loading` before the first answer, `ready` after a good one, `unavailable`
 * when the last request failed (the prices are then the last known ones, from `at`).
 */
export type FinancePriceState = {
  status: "loading" | "ready" | "unavailable";
  /** Euros per unit as decimal texts, keyed by CoinGecko id. */
  prices: Readonly<Record<string, string>>;
  /** When the prices were read (milliseconds since 1970), null before any. */
  at: number | null;
};

/** Where the Finance area gets its crypto prices. */
export type FinancePriceSource = {
  /** The prices of `ids` (with the padding), asking at most once a minute; it never throws. */
  read: (ids: readonly string[]) => Promise<FinancePriceState>;
  /** What it knows now, without asking. */
  current: () => FinancePriceState;
};

export type FinancePriceSourceOptions = {
  /** The `fetch` to use (the platform's by default). */
  fetch?: (address: string, options: RequestInit) => Promise<Response>;
  /** The clock, in milliseconds (`Date.now` by default). */
  now?: () => number;
};
