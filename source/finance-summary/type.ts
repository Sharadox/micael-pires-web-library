/**
 * The owner's investments as one JSON document: what micael-pires-investment exports (`finance-export`), what the
 * import encrypts into the owner's Finance folder (one item), and what the Finance area draws once unlocked.
 * Decimals are strings (exact, never floats); money is in euros. Nothing in it identifies a wallet or an account:
 * no addresses, extended public keys, account numbers or exchange transaction ids (ids are the record's hashes).
 */
export type FinanceSummary = {
  /** 2 since each tax year carries its declaration (version 1 had `undeclared` and `declared` instead). */
  version: 2;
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

/** One year of Portuguese tax figures (category G: crypto, shares, derivatives; category E: dividends) and what to declare. */
export type FinanceTaxYear = {
  year: number;
  crypto: {
    /** Held 365 days or more: exempt, still declared (Annex G1). */
    exemptGainEur: string;
    /** Held under 365 days: taxed at 28% or added to income (Annex G, or J for a foreign platform). */
    taxableGainEur: string;
    lossEur: string;
    sales: number;
  };
  stocks: { gainEur: string; lossEur: string; dividendsEur: string; withheldTaxEur: string; sales: number };
  /**
   * Where the year stands: `nothing-to-declare` (no line), `blocked` (a line waits on an open question) or `ready`
   * (every line can be typed in). Always the one its lines give (`checkFinanceSummary` checks it).
   */
  status: FinanceTaxYearStatus;
  /** What the year's IRS declaration (Modelo 3) needs, line by line. */
  declaration: readonly FinanceDeclarationLine[];
};

export type FinanceTaxYearStatus = "ready" | "blocked" | "nothing-to-declare";

/**
 * What a declaration line is about: crypto sold after 365 days or more (exempt, declared), under 365 days (taxed),
 * a sale of shares or fund units (ETFs), a derivative's yearly result (futures, CFDs), dividends, income paid in
 * crypto (interest, staking), crypto that left for a place not in the record (maybe a disposal), and a foreign
 * account to report.
 */
export type FinanceDeclarationKind =
  | "crypto-held-long"
  | "crypto-held-short"
  | "security-sale"
  | "derivative-result"
  | "dividend"
  | "crypto-income"
  | "crypto-disposal-unknown"
  | "foreign-account";

/** The Modelo 3's annexes a line can go in (E: capital income in Portugal; G, G1: gains; J: income from abroad). */
export type FinanceAnnex = "E" | "G" | "G1" | "J";

/**
 * A figure to type in: a sale's realization and acquisition values and expenses, a derivative's net income (signed),
 * income before foreign tax, and the tax paid abroad.
 */
export type FinanceDeclarationFigureKind =
  "realization" | "acquisition" | "expenses" | "net-income" | "gross-income" | "foreign-tax";

export type FinanceDeclarationFigure = { kind: FinanceDeclarationFigureKind; amountEur: string };

/**
 * One line of a year's declaration: where it goes (annex, table or quadro, field or code; each left out where it is
 * still to confirm), the figures to type in, the documents behind them (described in words, never ids), and the
 * open questions it waits on. Every line is for an accountant to confirm.
 */
export type FinanceDeclarationLine = {
  /** Kebab-case, unique in its year (`crypto-held-short-kraken`). */
  identifier: string;
  kind: FinanceDeclarationKind;
  /** Left out when the annex is still to confirm. */
  annex?: FinanceAnnex;
  /** The table (quadro) as the form writes it (`9.4A`, `7`, `8A`); left out when still to confirm. */
  table?: string;
  /** The field, line or code (`G30`, `E11`, `701`); left out when still to confirm or when the table has none. */
  field?: string;
  /** The source country's code in the form's Table X (`840`); left out when still to confirm. */
  sourceCountry?: string;
  /** The counterparty's country code in Table X (`372`); left out when still to confirm or not asked. */
  counterpartCountry?: string;
  /** What it is, in a sentence, and anything particular about it. */
  description: string;
  /** The totals to type in; a table with one row per sale has `entries` rows, listed in the source documents. */
  figures: readonly FinanceDeclarationFigure[];
  /** How many rows the table needs (one per sale); left out when one. */
  entries?: number;
  /** The documents behind the figures, in words (`Kraken ledger export 2023`), never an id. */
  sourceDocuments: readonly string[];
  /** The identifiers of the open questions that keep this line from being typed in. */
  blockedBy: readonly string[];
  /** Always true: every rule here is for an accountant to confirm. */
  confirm: true;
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
