import { expect, test } from "vitest";
import { checkFinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary-check";
import { FinanceSummaryError } from "@sharadox/micael-pires-web-library/finance-summary-error";
import { SAMPLE_FINANCE_SUMMARY } from "@sharadox/micael-pires-web-library/finance-sample-summary";

/** A summary to break on purpose, field by field. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Loose = Record<string, any>;

const copy = () => structuredClone(SAMPLE_FINANCE_SUMMARY) as unknown as Loose;

const refusal = (value: unknown) => {
  try {
    checkFinanceSummary(value);
  } catch (error) {
    expect(error).toBeInstanceOf(FinanceSummaryError);
    return (error as FinanceSummaryError).message;
  }
  throw new Error("accepted");
};

test("the sample passes as it is", () => {
  expect(checkFinanceSummary(copy())).toEqual(SAMPLE_FINANCE_SUMMARY);
});

test("an unknown version, or not a summary at all, is refused", () => {
  expect(refusal({ ...copy(), version: 1 })).toBe("$.version: an unknown version");
  expect(refusal({ ...copy(), version: 3 })).toBe("$.version: an unknown version");
  expect(refusal(null)).toBe("$: not an object");
  expect(refusal([])).toBe("$: not an object");
});

test("every field is checked, and the refusal names its path", () => {
  const cases: [(summary: Loose) => void, string][] = [
    [(summary) => (summary.generatedAt = "yesterday"), "$.generatedAt: not a time"],
    [(summary) => (summary.recordUntil = "2026-13-01"), "$.recordUntil: not a date"],
    [(summary) => delete summary.totals, "$.totals: not an object"],
    [(summary) => (summary.totals.depositedEur = 9500), "$.totals.depositedEur: not a decimal"],
    [(summary) => (summary.holdings = {}), "$.holdings: not a list"],
    [(summary) => (summary.holdings[0].kind = "bond"), "$.holdings[0].kind: not one of crypto, stablecoin, stock, etf"],
    [(summary) => (summary.holdings[0].network = 3), "$.holdings[0].network: not a text"],
    [
      (summary) => (summary.holdings[1].price = { coingeckoId: "Bitcoin!" }),
      "$.holdings[1].price.coingeckoId: not an identifier",
    ],
    [(summary) => (summary.holdings[5].price = { lastKnownEur: "1" }), "$.holdings[5].price.at: not a date"],
    [(summary) => (summary.holdings[5].price = "1"), "$.holdings[5].price: not an object"],
    [(summary) => (summary.holdings[0].place = "Trezor Wallet"), "$.holdings[0].place: not an identifier"],
    [
      (summary) => (summary.platforms[0].place.kind = "bank"),
      "$.platforms[0].place.kind: not one of exchange, broker, hardware-wallet, software-wallet",
    ],
    [
      (summary) => (summary.transactions[0].kind = "gift"),
      "$.transactions[0].kind: not one of deposit, withdrawal, buy, sell, swap, transfer, fee, staking-reward, interest, dividend, futures-result",
    ],
    [(summary) => (summary.transactions[0].feeEur = null), "$.transactions[0].feeEur: not a decimal"],
    [(summary) => (summary.transactions[5].counterpart = []), "$.transactions[5].counterpart: not an object"],
    [
      (summary) => (summary.transactions[5].counterpart.quantity = "many"),
      "$.transactions[5].counterpart.quantity: not a decimal",
    ],
    [(summary) => (summary.taxYears[0].year = 21), "$.taxYears[0].year: not a year"],
    [(summary) => (summary.taxYears[0].crypto.sales = -1), "$.taxYears[0].crypto.sales: not a count"],
    [
      (summary) => (summary.taxYears[0].status = "declared"),
      "$.taxYears[0].status: not one of ready, blocked, nothing-to-declare",
    ],
    [(summary) => (summary.taxYears[2].declaration = {}), "$.taxYears[2].declaration: not a list"],
    [
      (summary) => (summary.taxYears[2].declaration[0].identifier = "Short Term"),
      "$.taxYears[2].declaration[0].identifier: not an identifier",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].kind = "gift"),
      "$.taxYears[2].declaration[0].kind: not one of crypto-held-long, crypto-held-short, security-sale, derivative-result, dividend, crypto-income, crypto-disposal-unknown, foreign-account",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].annex = "Z"),
      "$.taxYears[2].declaration[0].annex: not one of E, G, G1, J",
    ],
    [(summary) => (summary.taxYears[2].declaration[0].table = ""), "$.taxYears[2].declaration[0].table: not a text"],
    [(summary) => (summary.taxYears[2].declaration[0].field = 30), "$.taxYears[2].declaration[0].field: not a text"],
    [
      (summary) => (summary.taxYears[2].declaration[0].counterpartCountry = "Ireland"),
      "$.taxYears[2].declaration[0].counterpartCountry: not a country code",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceCountry = "84"),
      "$.taxYears[2].declaration[0].sourceCountry: not a country code",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].description = "Crypto sold on Binance."),
      "$.taxYears[2].declaration[0].description: not a field of its type",
    ],
    [
      (summary) => delete summary.taxYears[2].declaration[0].place,
      "$.taxYears[2].declaration[0].place: missing for its kind",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].place = "Binance"),
      "$.taxYears[2].declaration[0].place: not an identifier",
    ],
    [
      (summary) => (summary.taxYears[4].declaration[2].place = "kraken"),
      "$.taxYears[4].declaration[2].place: not for its kind",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].subject = "shares"),
      "$.taxYears[2].declaration[0].subject: not for its kind",
    ],
    [
      (summary) => (summary.taxYears[4].declaration[0].subject = "shares"),
      "$.taxYears[4].declaration[0].subject: not one of futures, contracts-for-difference, contract-for-difference-payments",
    ],
    [
      (summary) => delete summary.taxYears[4].declaration[2].subject,
      "$.taxYears[4].declaration[2].subject: missing for its kind",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].figures[0].kind = "profit"),
      "$.taxYears[2].declaration[0].figures[0].kind: not one of realization, acquisition, expenses, net-income, gross-income, foreign-tax",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].figures[0].amountEur = "a lot"),
      "$.taxYears[2].declaration[0].figures[0].amountEur: not a decimal",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].entries = 0),
      "$.taxYears[2].declaration[0].entries: not a count",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].entries = "2"),
      "$.taxYears[2].declaration[0].entries: not a count",
    ],
    [(summary) => (summary.openQuestions = {}), "$.taxYears[2].declaration[0].blockedBy[0]: not an open question"],
    [(summary) => (summary.openQuestions = [null]), "$.taxYears[2].declaration[0].blockedBy[0]: not an open question"],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceDocuments = []),
      "$.taxYears[2].declaration[0].sourceDocuments: no document",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceDocuments[0] = "Binance transaction history export 2023"),
      "$.taxYears[2].declaration[0].sourceDocuments[0]: not an object",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceDocuments[0].kind = "receipt"),
      "$.taxYears[2].declaration[0].sourceDocuments[0].kind: not one of ledger, ledger-export, transaction-history, account-statement, blockchain-history, manual-entries, tax-report",
    ],
    [
      (summary) => delete summary.taxYears[2].declaration[0].sourceDocuments[0].place,
      "$.taxYears[2].declaration[0].sourceDocuments[0].place: missing for its kind",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceDocuments[1].place = "binance"),
      "$.taxYears[2].declaration[0].sourceDocuments[1].place: not for its kind",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceDocuments[0].year = "2023"),
      "$.taxYears[2].declaration[0].sourceDocuments[0].year: not a year",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].sourceDocuments[0].name = "History"),
      "$.taxYears[2].declaration[0].sourceDocuments[0].name: not a field of its type",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].blockedBy = ["no-such-question"]),
      "$.taxYears[2].declaration[0].blockedBy[0]: not an open question",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].blockedBy = "usdt-flow"),
      "$.taxYears[2].declaration[0].blockedBy: not a list",
    ],
    [
      (summary) => (summary.taxYears[2].declaration[0].confirm = false),
      "$.taxYears[2].declaration[0].confirm: not true",
    ],
    [
      (summary) => summary.taxYears[2].declaration.push(structuredClone(summary.taxYears[2].declaration[0])),
      "$.taxYears[2].declaration[4].identifier: not unique in its year",
    ],
    [(summary) => (summary.taxYears[2].status = "ready"), "$.taxYears[2].status: not what its lines give (blocked)"],
    [
      (summary) => (summary.taxYears[0].declaration = []),
      "$.taxYears[0].status: not what its lines give (nothing-to-declare)",
    ],
    [(summary) => (summary.taxYears[3].status = "blocked"), "$.taxYears[3].status: not what its lines give (ready)"],
    [(summary) => (summary.openQuestions[0].date = "March"), "$.openQuestions[0].date: not a date"],
    [
      (summary) => (summary.openQuestions[2].identifier = "Open Positions"),
      "$.openQuestions[2].identifier: not an identifier",
    ],
    [
      (summary) => (summary.openQuestions[0].kind = "gift"),
      "$.openQuestions[0].kind: not one of unknown-origin, unknown-destination, price-unknown, open-position-value",
    ],
    [
      (summary) => (summary.openQuestions[0].title = "An Unknown USDT Flow"),
      "$.openQuestions[0].title: not a field of its type",
    ],
    [(summary) => delete summary.openQuestions[1].place, "$.openQuestions[1].place: missing for its kind"],
    [(summary) => (summary.openQuestions[1].place = "Kraken"), "$.openQuestions[1].place: not an identifier"],
    [(summary) => delete summary.openQuestions[1].asset, "$.openQuestions[1].asset: missing for its kind"],
    [(summary) => (summary.openQuestions[2].asset = "ETH"), "$.openQuestions[2].asset: not for its kind"],
    [
      (summary) => (summary.openQuestions[0].channel = "card"),
      "$.openQuestions[0].channel: not one of pay, merchant-pay",
    ],
    [(summary) => (summary.openQuestions[1].channel = "merchant-pay"), "$.openQuestions[1].channel: not one of pay"],
    [(summary) => (summary.openQuestions[2].channel = "pay"), "$.openQuestions[2].channel: not for its kind"],
  ];
  for (const [change, message] of cases) {
    const summary = copy();
    change(summary);
    expect(refusal(summary)).toBe(message);
  }
});

test("anything that looks like an address, a key or an account number is refused, naming only its path", () => {
  const address = `0x${"ab".repeat(20)}`;
  const summary = copy();
  summary.openQuestions[0].asset = `Sent to ${address} in 2022.`;
  const message = refusal(summary);
  expect(message).toBe("$.openQuestions[0].asset: looks like an address, a key, an account number or a transaction id");
  expect(message).not.toContain(address);
  const extra = copy();
  extra.note = `bc1q${"x".repeat(38)}`;
  expect(refusal(extra)).toBe("$.note: looks like an address, a key, an account number or a transaction id");
});

test("accepts the export's own id formats, and long signed quantities, as they are", () => {
  const ids = [
    "kraken-trade-0123456789abcdef0123",
    "wallet-arrival-0123456789abcdef0123-usdt",
    "manual-01890a5d-ac96-774b-bcce-b302099a8057",
    "binance-futures-futures-result-0123456789abcdef0123",
  ];
  for (const id of ids) {
    const summary = copy();
    summary.transactions[0].id = id;
    summary.openQuestions[0].identifier = id;
    expect(() => checkFinanceSummary(summary), id).not.toThrow();
  }
  const summary = copy();
  summary.transactions[0].quantity = "-1234567890.123456789012345678";
  summary.transactions[0].valueEur = "-1234567890.12";
  summary.holdings[0].quantity = "123456789012.000000000000000001";
  summary.taxYears[2].declaration[0].entries = 2;
  expect(() => checkFinanceSummary(summary)).not.toThrow();
});
