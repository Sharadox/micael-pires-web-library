/**
 * The owner's investments as one JSON document: what micael-pires-investment exports (`finance-export`), what the
 * import encrypts into the owner's Finance folder (one item), and what the Finance area draws once unlocked.
 * Decimals are strings (exact, never floats); money is in euros. Nothing in it identifies a wallet or an account:
 * no addresses, extended public keys, account numbers or exchange transaction ids (ids are the record's hashes).
 */
export type FinanceSummary = {
  /**
   * 2 since each tax year carries its declaration (version 1 had `undeclared` and `declared` instead), its lines,
   * documents and open questions as data only (no sentences: the interface words them in each language).
   */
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
  /**
   * Every year with activity, and every year a foreign account (an exchange or a broker abroad) was open at some
   * point, from the first year with activity to the export's year, oldest first; each such year has that account's
   * `foreign-account` line.
   */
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
 * What exactly a line is about, where its kind covers several things: shares or fund units (ETFs) sold; futures,
 * contracts for difference (CFDs, leveraged or short positions) or the payments on CFD positions; interest (vouchers,
 * cashback) or staking rewards paid in crypto. `DECLARATION_LINE_SHAPES` says which kind takes which.
 */
export type FinanceDeclarationSubject =
  | "shares"
  | "funds"
  | "futures"
  | "contracts-for-difference"
  | "contract-for-difference-payments"
  | "interest"
  | "staking";

/**
 * A kind of document behind a line's figures: a platform's ledger (read through its interface), a ledger export, a
 * transaction history export, an account statement; the public blockchains' wallet history, the record's manual
 * entries (with their receipts) and the record's own crypto tax report (`record/report/tax-<year>.md`).
 */
export type FinanceSourceDocumentKind =
  | "ledger"
  | "ledger-export"
  | "transaction-history"
  | "account-statement"
  | "blockchain-history"
  | "manual-entries"
  | "tax-report";

/**
 * A document behind a line's figures, as data the interface names in each language: its kind, the platform it comes
 * from (for a ledger, a ledger export, a transaction history or an account statement; never for the others) and its
 * year. Never an id.
 */
export type FinanceSourceDocument = {
  kind: FinanceSourceDocumentKind;
  /** A place identifier; there exactly when `SOURCE_DOCUMENT_SHAPES` says so. */
  place?: string;
  year: number;
};

/**
 * One line of a year's declaration: where it goes (annex, table or quadro, field or code; each left out where it is
 * still to confirm), what it is about as data (its kind, place and subject: the interface writes its sentence in each
 * language), the figures to type in, the documents behind them, and the open questions it waits on. Every line is for
 * an accountant to confirm. `checkFinanceSummary` refuses any other field (a `description` included).
 */
export type FinanceDeclarationLine = {
  /** Kebab-case, unique in its year (`crypto-held-short-kraken`). */
  identifier: string;
  kind: FinanceDeclarationKind;
  /**
   * The platform the line is about (sold on, paid through, the account itself), a place identifier: there exactly
   * when `DECLARATION_LINE_SHAPES` says so (every kind but income paid in crypto and crypto sent somewhere unknown).
   */
  place?: string;
  /** What exactly, for the kinds that cover several things (see `FinanceDeclarationSubject`); else left out. */
  subject?: FinanceDeclarationSubject;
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
  /** The totals to type in; a table with one row per sale has `entries` rows, listed in the source documents. */
  figures: readonly FinanceDeclarationFigure[];
  /** How many rows the table needs (one per sale); left out when one. */
  entries?: number;
  /** The documents behind the figures, at least one. */
  sourceDocuments: readonly FinanceSourceDocument[];
  /** The identifiers of the open questions that keep this line from being typed in. */
  blockedBy: readonly string[];
  /** Always true: every rule here is for an accountant to confirm. */
  confirm: true;
};

/**
 * What an open question is about: crypto that arrived from a place not in the record (its cost unknown), crypto that
 * left for one, an asset without a price source, and a broker's open positions its statement doesn't value.
 */
export type FinanceOpenQuestionKind =
  "unknown-origin" | "unknown-destination" | "price-unknown" | "open-position-value";

/** How crypto moved, when not by a plain transfer: through the platform's payment service (Binance Pay), or paying a merchant with it. */
export type FinanceOpenQuestionChannel = "pay" | "merchant-pay";

/**
 * Something the record can't settle alone, as data the interface words in each language (`openQuestionText`): its
 * kind, the place and the asset it is about, and how the crypto moved. `OPEN_QUESTION_SHAPES` says which fields each
 * kind has; `checkFinanceSummary` refuses any other (a `title` or a `detail` included).
 */
export type FinanceOpenQuestion = {
  identifier: string;
  kind: FinanceOpenQuestionKind;
  /** A place identifier: where the crypto arrived or left, or the broker. */
  place?: string;
  /** For crypto that arrived or left through the platform's payment service. */
  channel?: FinanceOpenQuestionChannel;
  /** `yyyy-mm-dd`. */
  date?: string;
  asset?: string;
  quantity?: string;
  amountEur?: string;
};
