/**
 * The owner's investments as one JSON document: what micael-pires-investment exports (`finance-export`), what the
 * import encrypts into the owner's Finance folder (one item), and what the Finance area draws once unlocked.
 * Decimals are strings (exact, never floats); money is in euros. Nothing in it identifies a wallet or an account:
 * no addresses, extended public keys, account numbers or exchange transaction ids (ids are the record's hashes).
 */
export type FinanceSummary = {
  version: 1;
  /** When the export ran, ISO 8601 UTC. */
  generatedAt: string;
  /** The record's last event date, `yyyy-mm-dd`. */
  recordUntil: string;
  totals: {
    /** Euros deposited into every platform, all time. */
    depositedEur: string;
    /** Euros taken out, all time. */
    withdrawnEur: string;
    /** Deposited minus withdrawn. */
    netInvestedEur: string;
    /** Results already closed (sales, futures, interest), in euros, all time. */
    realizedResultEur: string;
  };
  holdings: readonly FinanceHolding[];
  platforms: readonly FinancePlatform[];
  transactions: readonly FinanceTransaction[];
  taxYears: readonly FinanceTaxYear[];
  openQuestions: readonly FinanceOpenQuestion[];
};

export type FinanceAssetKind = "crypto" | "stablecoin" | "stock" | "etf";

/** A place the owner keeps assets: an exchange, a broker or a wallet, named generically, never by address. */
export type FinancePlace = {
  /**
   * Any kebab-case name (`kraken`, `binance`, `binance-futures`, `etoro`, `wallet`, `old-metamask`, `hyperliquid`…);
   * the interface names an unknown one by its identifier in Title Case.
   */
  identifier: string;
  kind: "exchange" | "broker" | "hardware-wallet" | "software-wallet";
};

export type FinanceHolding = {
  /** The ticker as the record writes it (`BTC`, `ETH`, `VWCE`). */
  asset: string;
  kind: FinanceAssetKind;
  /** A place identifier. */
  place: string;
  /** The network of a wallet holding (`bitcoin`, `ethereum`, `arbitrum-one`, `solana`…), never its address. */
  network?: string;
  quantity: string;
  /** What the remaining lots cost, in euros (first in, first out). */
  costEur: string;
  /**
   * How the browser prices it: a CoinGecko id for crypto; stocks and ETFs (eToro CFDs on US ETFs included) carry
   * their last known price per unit, in euros, and its day.
   */
  price: { coingeckoId: string } | { lastKnownEur: string; at: string };
};

export type FinancePlatform = {
  place: FinancePlace;
  depositedEur: string;
  withdrawnEur: string;
  /** First and last activity, `yyyy-mm-dd`. */
  from: string;
  until: string;
};

export type FinanceTransactionKind =
  | "deposit"
  | "withdrawal"
  | "buy"
  | "sell"
  | "swap"
  | "transfer"
  | "fee"
  | "staking-reward"
  | "interest"
  | "dividend"
  | "futures-result";

export type FinanceTransaction = {
  /** The record's own hashed id. */
  id: string;
  /** `yyyy-mm-dd`. */
  date: string;
  kind: FinanceTransactionKind;
  /** A place identifier. */
  place: string;
  /** The asset moved; a dividend's is `USD` (net dollars), its instrument in `counterpart.asset`. */
  asset: string;
  /** Signed: a futures result's loss is negative. */
  quantity: string;
  /**
   * The euro value on the day (the ECB's rate for dollar amounts), signed like `quantity`; left out when unknown (some
   * fees and transfers in coins other than dollars), shown as a dash and never summed.
   */
  valueEur?: string;
  feeEur?: string;
  /** For a swap or a transfer: the other side; for a dividend, the instrument (`asset`). */
  counterpart?: { asset?: string; quantity?: string; place?: string };
};

/** One year of Portuguese tax figures (category G: crypto held under 365 days, shares). */
export type FinanceTaxYear = {
  year: number;
  crypto: {
    /** Held 365 days or more: exempt, still declared (Annex G1). */
    exemptGainEur: string;
    /** Held under 365 days: taxed at 28% or added to income (Annex G). */
    taxableGainEur: string;
    lossEur: string;
    sales: number;
  };
  stocks: { gainEur: string; lossEur: string; dividendsEur: string; withheldTaxEur: string; sales: number };
  /** Every declarable figure of the year not declared yet, each described ("accountant to confirm" for now). */
  undeclared: readonly { description: string; amountEur: string }[];
  /** Whether the record marks the year as declared (always false for now). */
  declared: boolean;
};

/** Something the record can't settle alone (an unknown USDT flow, a place not in the record). */
export type FinanceOpenQuestion = {
  identifier: string;
  title: string;
  detail: string;
  /** `yyyy-mm-dd`. */
  date?: string;
  asset?: string;
  quantity?: string;
  amountEur?: string;
};
