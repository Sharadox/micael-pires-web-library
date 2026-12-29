import type {
  FinanceDeclarationLine,
  FinanceTransaction,
  FinanceTransactionKind,
  FinanceSummary,
} from "@sharadox/micael-pires-web-library/finance-summary/type";

/** One made-up transaction: `[date, kind, place, asset, quantity, valueEur?, feeEur?]`. */
type Row = [string, FinanceTransactionKind, string, string, string, string?, string?];

const ROWS: readonly Row[] = [
  ["2021-03-02", "deposit", "kraken", "EUR", "1500", "1500"],
  ["2021-03-03", "buy", "kraken", "BTC", "0.031", "1420.00", "3.70"],
  ["2021-05-10", "deposit", "binance", "EUR", "1800", "1800"],
  ["2021-05-11", "buy", "binance", "ETH", "0.6", "1380.00", "1.38"],
  ["2021-05-11", "buy", "binance", "USDT", "400", "330.00", "0.33"],
  ["2021-09-02", "transfer", "kraken", "BTC", "0.03", undefined, "0.40"],
  ["2021-12-20", "staking-reward", "kraken", "DOT", "0.84", "21.10"],
  ["2022-02-01", "deposit", "etoro", "EUR", "1500", "1500"],
  ["2022-02-02", "buy", "etoro", "VWCE", "8", "820.00"],
  ["2022-03-14", "withdrawal", "binance", "USDT", "420", "382.00", "0.80"],
  ["2022-06-18", "sell", "binance", "ETH", "0.2", "196.40", "0.20"],
  ["2022-11-09", "swap", "binance", "ETH", "0.15", "171.00", "0.17"],
  ["2023-01-17", "interest", "kraken", "USDC", "4.12", "3.85"],
  ["2023-04-05", "sell", "binance", "SOL", "9", "185.20", "0.19"],
  ["2023-08-14", "withdrawal", "binance", "EUR", "1568", "1568"],
  ["2023-10-02", "deposit", "kraken", "EUR", "2200", "2200"],
  ["2023-10-03", "buy", "kraken", "BTC", "0.0741", "2050.00", "5.30"],
  ["2023-10-20", "transfer", "kraken", "BTC", "0.0742", undefined, "0.25"],
  ["2024-01-15", "deposit", "etoro", "EUR", "1000", "1000"],
  ["2024-01-16", "buy", "etoro", "IWDA", "8", "720.00"],
  ["2024-05-28", "dividend", "etoro", "USD", "19.90", "18.40"],
  ["2024-07-01", "sell", "kraken", "DOT", "0.84", "5.10", "0.05"],
  ["2024-11-11", "buy", "kraken", "ETH", "0.35", "940.00", "2.40"],
  ["2024-11-12", "transfer", "kraken", "ETH", "0.35", undefined, "1.10"],
  ["2025-03-03", "deposit", "kraken", "EUR", "1500", "1500"],
  ["2025-03-04", "buy", "kraken", "SOL", "6.2", "720.40", "1.80"],
  ["2025-03-05", "transfer", "kraken", "SOL", "6.2", undefined, "0.01"],
  ["2025-05-27", "dividend", "etoro", "USD", "23.85", "22.10"],
  ["2025-06-02", "buy", "etoro", "VWCE", "4", "440.00"],
  ["2025-09-19", "futures-result", "kraken", "BTC", "-0.0006", "-48.60", "0.90"],
  ["2026-02-10", "buy", "etoro", "ASML", "1", "610.00"],
  ["2026-06-01", "buy", "kraken", "USDC", "350", "350.00"],
  ["2026-08-21", "buy", "kraken", "BTC", "0.0105", "690.00", "1.70"],
  ["2026-11-30", "withdrawal", "kraken", "EUR", "400", "400"],
  ["2026-12-02", "fee", "etoro", "EUR", "5", "5.00"],
];

/** Monthly staking rewards, for a History of a realistic length: ETH from December 2024, SOL from April 2025. */
const month = (start: string, count: number) =>
  Array.from({ length: count }, (_, index) => {
    const [year, number] = start.split("-").map(Number) as [number, number];
    const date = new Date(Date.UTC(year, number - 1 + index, 28));
    return date.toISOString().slice(0, 10);
  });
const REWARDS: readonly Row[] = [
  ...month("2024-12", 24).map((date, index): Row => [
    date,
    "staking-reward",
    "metamask",
    "ETH",
    "0.0021",
    String(5.4 + (index % 5) * 0.3),
  ]),
  ...month("2025-04", 20).map((date, index): Row => [
    date,
    "staking-reward",
    "phantom",
    "SOL",
    "0.031",
    String(3.9 + (index % 4) * 0.2),
  ]),
];

const transactions: FinanceTransaction[] = [...ROWS, ...REWARDS].map(
  ([date, kind, place, asset, quantity, valueEur, feeEur], index) => ({
    id: `sample-${String(index + 1).padStart(4, "0")}`,
    date,
    kind,
    place,
    asset,
    quantity,
    ...(valueEur === undefined ? {} : { valueEur }),
    ...(feeEur === undefined ? {} : { feeEur }),
    ...(kind === "transfer"
      ? { counterpart: { place: asset === "BTC" ? "trezor" : asset === "SOL" ? "phantom" : "metamask" } }
      : kind === "swap"
        ? { counterpart: { asset: "SOL", quantity: "9" } }
        : kind === "dividend"
          ? { counterpart: { asset: "VWCE" } }
          : {}),
  }),
);

/** The made-up foreign accounts and the year each was first used: open ever since. */
const FOREIGN_ACCOUNTS: readonly [string, number][] = [
  ["binance", 2021],
  ["etoro", 2022],
  ["kraken", 2021],
];

/** A year's Annex J, table 11 lines: one per foreign account open at some point that year. */
const foreignAccounts = (year: number): FinanceDeclarationLine[] =>
  FOREIGN_ACCOUNTS.filter(([, from]) => from <= year).map(([place]) => ({
    identifier: `foreign-account-${place}`,
    kind: "foreign-account",
    place,
    annex: "J",
    table: "11",
    figures: [],
    sourceDocuments: [{ kind: "account-statement", place, year }],
    blockedBy: [],
    confirm: true,
  }));

/**
 * A made-up FinanceSummary for development and tests: a few crypto holdings across an exchange, a hardware wallet
 * and software wallets, two ETFs and a stock, five years of transactions, tax years with their declaration lines (one
 * blocked by an open question; every year has its foreign accounts' lines), and three open questions. None of it is the owner's: the interface labels it "Sample Data".
 *
 * @example
 * SAMPLE_FINANCE_SUMMARY.holdings.length; // 8
 */
export const SAMPLE_FINANCE_SUMMARY: FinanceSummary = {
  version: 2,
  generatedAt: "2026-12-28T09:00:00.000Z",
  recordUntil: "2026-12-02",
  totals: { depositedEur: "9500", withdrawnEur: "2350", netInvestedEur: "7150", realizedResultEur: "412.35" },
  holdings: [
    {
      asset: "BTC",
      kind: "crypto",
      place: "trezor",
      network: "bitcoin",
      quantity: "0.0842",
      costEur: "4210.50",
      price: { coingeckoId: "bitcoin" },
    },
    {
      asset: "BTC",
      kind: "crypto",
      place: "kraken",
      quantity: "0.0105",
      costEur: "690.00",
      price: { coingeckoId: "bitcoin" },
    },
    {
      asset: "ETH",
      kind: "crypto",
      place: "metamask",
      network: "arbitrum-one",
      quantity: "0.75",
      costEur: "1650.00",
      price: { coingeckoId: "ethereum" },
    },
    {
      asset: "SOL",
      kind: "crypto",
      place: "phantom",
      network: "solana",
      quantity: "6.2",
      costEur: "720.40",
      price: { coingeckoId: "solana" },
    },
    {
      asset: "USDC",
      kind: "stablecoin",
      place: "kraken",
      quantity: "354.12",
      costEur: "350.00",
      price: { coingeckoId: "usd-coin" },
    },
    {
      asset: "VWCE",
      kind: "etf",
      place: "etoro",
      quantity: "12",
      costEur: "1260.00",
      price: { lastKnownEur: "142.18", at: "2026-12-24" },
    },
    {
      asset: "IWDA",
      kind: "etf",
      place: "etoro",
      quantity: "8",
      costEur: "720.00",
      price: { lastKnownEur: "101.35", at: "2026-12-24" },
    },
    {
      asset: "ASML",
      kind: "stock",
      place: "etoro",
      quantity: "1",
      costEur: "610.00",
      price: { lastKnownEur: "702.40", at: "2026-12-24" },
    },
  ],
  platforms: [
    {
      place: { identifier: "kraken", kind: "exchange" },
      depositedEur: "5200",
      withdrawnEur: "400",
      from: "2021-03-02",
      until: "2026-11-30",
    },
    {
      place: { identifier: "binance", kind: "exchange" },
      depositedEur: "1800",
      withdrawnEur: "1950",
      from: "2021-05-10",
      until: "2023-08-14",
    },
    {
      place: { identifier: "etoro", kind: "broker" },
      depositedEur: "2500",
      withdrawnEur: "0",
      from: "2022-02-01",
      until: "2026-12-02",
    },
    {
      place: { identifier: "trezor", kind: "hardware-wallet" },
      depositedEur: "0",
      withdrawnEur: "0",
      from: "2021-09-02",
      until: "2023-10-20",
    },
    {
      place: { identifier: "metamask", kind: "software-wallet" },
      depositedEur: "0",
      withdrawnEur: "0",
      from: "2024-11-12",
      until: "2024-11-12",
    },
    {
      place: { identifier: "phantom", kind: "software-wallet" },
      depositedEur: "0",
      withdrawnEur: "0",
      from: "2025-03-05",
      until: "2025-03-05",
    },
  ],
  transactions,
  taxYears: [
    {
      year: 2021,
      crypto: { exemptGainEur: "0", taxableGainEur: "0", lossEur: "0", sales: 0 },
      stocks: { gainEur: "0", lossEur: "0", dividendsEur: "0", withheldTaxEur: "0", sales: 0 },
      status: "ready",
      declaration: foreignAccounts(2021),
    },
    {
      year: 2022,
      crypto: { exemptGainEur: "0", taxableGainEur: "0", lossEur: "210.30", sales: 2 },
      stocks: { gainEur: "0", lossEur: "0", dividendsEur: "0", withheldTaxEur: "0", sales: 0 },
      status: "ready",
      declaration: foreignAccounts(2022),
    },
    {
      year: 2023,
      crypto: { exemptGainEur: "0", taxableGainEur: "185.20", lossEur: "0", sales: 1 },
      stocks: { gainEur: "0", lossEur: "0", dividendsEur: "0", withheldTaxEur: "0", sales: 0 },
      status: "blocked",
      declaration: [
        {
          identifier: "crypto-held-short-binance",
          kind: "crypto-held-short",
          place: "binance",
          annex: "J",
          table: "9.4A",
          figures: [
            { kind: "realization", amountEur: "185.20" },
            { kind: "acquisition", amountEur: "0" },
            { kind: "expenses", amountEur: "0.19" },
          ],
          sourceDocuments: [
            { kind: "transaction-history", place: "binance", year: 2023 },
            { kind: "tax-report", year: 2023 },
          ],
          blockedBy: ["sol-origin"],
          confirm: true,
        },
        ...foreignAccounts(2023),
      ],
    },
    {
      year: 2024,
      crypto: { exemptGainEur: "-16.05", taxableGainEur: "0", lossEur: "0", sales: 1 },
      stocks: { gainEur: "0", lossEur: "0", dividendsEur: "18.40", withheldTaxEur: "2.76", sales: 0 },
      status: "ready",
      declaration: [
        {
          identifier: "crypto-held-long-kraken",
          kind: "crypto-held-long",
          place: "kraken",
          annex: "G1",
          table: "7",
          counterpartCountry: "372",
          figures: [
            { kind: "realization", amountEur: "5.10" },
            { kind: "acquisition", amountEur: "21.10" },
            { kind: "expenses", amountEur: "0.05" },
          ],
          sourceDocuments: [
            { kind: "ledger", place: "kraken", year: 2024 },
            { kind: "tax-report", year: 2024 },
          ],
          blockedBy: [],
          confirm: true,
        },
        {
          identifier: "dividend-840",
          kind: "dividend",
          place: "etoro",
          annex: "J",
          table: "8A",
          field: "E11",
          sourceCountry: "840",
          figures: [
            { kind: "gross-income", amountEur: "21.16" },
            { kind: "foreign-tax", amountEur: "2.76" },
          ],
          sourceDocuments: [{ kind: "account-statement", place: "etoro", year: 2024 }],
          blockedBy: [],
          confirm: true,
        },
        ...foreignAccounts(2024),
      ],
    },
    {
      year: 2025,
      crypto: { exemptGainEur: "0", taxableGainEur: "0", lossEur: "48.60", sales: 0 },
      stocks: { gainEur: "0", lossEur: "0", dividendsEur: "22.10", withheldTaxEur: "3.32", sales: 0 },
      status: "ready",
      declaration: [
        {
          identifier: "derivative-result-kraken",
          kind: "derivative-result",
          place: "kraken",
          subject: "futures",
          annex: "J",
          table: "9.2B",
          field: "G30",
          counterpartCountry: "372",
          figures: [{ kind: "net-income", amountEur: "-48.60" }],
          sourceDocuments: [{ kind: "ledger", place: "kraken", year: 2025 }],
          blockedBy: [],
          confirm: true,
        },
        {
          identifier: "dividend-840",
          kind: "dividend",
          place: "etoro",
          annex: "J",
          table: "8A",
          field: "E11",
          sourceCountry: "840",
          figures: [
            { kind: "gross-income", amountEur: "25.42" },
            { kind: "foreign-tax", amountEur: "3.32" },
          ],
          sourceDocuments: [{ kind: "account-statement", place: "etoro", year: 2025 }],
          blockedBy: [],
          confirm: true,
        },
        {
          identifier: "crypto-income-staking",
          kind: "crypto-income",
          subject: "staking",
          figures: [{ kind: "gross-income", amountEur: "113.70" }],
          sourceDocuments: [{ kind: "blockchain-history", year: 2025 }],
          blockedBy: [],
          confirm: true,
        },
        ...foreignAccounts(2025),
      ],
    },
    {
      year: 2026,
      crypto: { exemptGainEur: "0", taxableGainEur: "0", lossEur: "0", sales: 0 },
      stocks: { gainEur: "0", lossEur: "0", dividendsEur: "0", withheldTaxEur: "0", sales: 0 },
      status: "ready",
      declaration: foreignAccounts(2026),
    },
  ],
  openQuestions: [
    {
      identifier: "usdt-flow",
      kind: "unknown-destination",
      place: "binance",
      date: "2022-03-14",
      asset: "USDT",
      quantity: "420",
      amountEur: "382.00",
    },
    {
      identifier: "sol-origin",
      kind: "unknown-origin",
      place: "kraken",
      date: "2022-11-09",
      asset: "SOL",
      quantity: "9",
    },
    { identifier: "etoro-open-position-value", kind: "open-position-value", place: "etoro" },
  ],
};
