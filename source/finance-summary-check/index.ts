import { FinanceSummaryError } from "@sharadox/micael-pires-web-library/finance-summary-error";
import { findSensitiveString } from "@sharadox/micael-pires-web-library/sensitive-string-check";
import { DECLARATION_LINE_SHAPES } from "@sharadox/micael-pires-web-library/finance-declaration-shape";
import { OPEN_QUESTION_SHAPES } from "@sharadox/micael-pires-web-library/finance-open-question-shape";
import { SOURCE_DOCUMENT_SHAPES } from "@sharadox/micael-pires-web-library/finance-source-document-shape";
import type {
  FinanceDeclarationKind,
  FinanceOpenQuestionKind,
  FinanceSourceDocumentKind,
  FinanceSummary,
} from "@sharadox/micael-pires-web-library/finance-summary/type";

type Value = Record<string, unknown>;

const ASSET_KINDS = ["crypto", "stablecoin", "stock", "etf"];
const PLACE_KINDS = ["exchange", "broker", "hardware-wallet", "software-wallet"];
const TRANSACTION_KINDS = [
  "deposit",
  "withdrawal",
  "buy",
  "sell",
  "swap",
  "transfer",
  "fee",
  "staking-reward",
  "interest",
  "dividend",
  "futures-result",
];
const YEAR_STATUSES = ["ready", "blocked", "nothing-to-declare"];
const DECLARATION_KINDS = Object.keys(DECLARATION_LINE_SHAPES);
const SOURCE_DOCUMENT_KINDS = Object.keys(SOURCE_DOCUMENT_SHAPES);
const OPEN_QUESTION_KINDS = Object.keys(OPEN_QUESTION_SHAPES);
const ANNEXES = ["E", "G", "G1", "J"];
const FIGURE_KINDS = ["realization", "acquisition", "expenses", "net-income", "gross-income", "foreign-tax"];
/** A country's code in the Modelo 3's Table X: three digits. */
const COUNTRY = /^\d{3}$/;
const DECIMAL = /^-?\d+(\.\d+)?$/;
const IDENTIFIER = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

const refuse = (path: string, reason: string): never => {
  throw new FinanceSummaryError(path, reason);
};
const isDate = (value: unknown): value is string =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) &&
  new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);

const object = (value: unknown, path: string): Value =>
  value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Value)
    : refuse(path, "not an object");
const list = (value: unknown, path: string): readonly unknown[] =>
  Array.isArray(value) ? value : refuse(path, "not a list");
const decimal = (value: unknown, path: string) => {
  if (typeof value !== "string" || !DECIMAL.test(value)) refuse(path, "not a decimal");
};
const text = (value: unknown, path: string) => {
  if (typeof value !== "string" || value.trim() === "") refuse(path, "not a text");
};
const identifier = (value: unknown, path: string) => {
  if (typeof value !== "string" || !IDENTIFIER.test(value)) refuse(path, "not an identifier");
};
const date = (value: unknown, path: string) => {
  if (!isDate(value)) refuse(path, "not a date");
};
const count = (value: unknown, path: string) => {
  if (!Number.isInteger(value) || (value as number) < 0) refuse(path, "not a count");
};
const oneOf = (value: unknown, path: string, choices: readonly string[]) => {
  if (!choices.includes(value as string)) refuse(path, `not one of ${choices.join(", ")}`);
};
/** Checks a field only when it is there. */
const optional = (value: unknown, path: string, check: (value: unknown, path: string) => void) => {
  if (value !== undefined) check(value, path);
};
const fields = (value: Value, path: string, checks: Record<string, (value: unknown, path: string) => void>) => {
  for (const [name, check] of Object.entries(checks)) check(value[name], `${path}.${name}`);
};
/** Checks the fields, then refuses any field the checks don't name (an old sentence field, a typo). */
const exactly = (value: Value, path: string, checks: Record<string, (value: unknown, path: string) => void>) => {
  fields(value, path, checks);
  for (const name of Object.keys(value)) if (!(name in checks)) refuse(`${path}.${name}`, "not a field of its type");
};
/** A field its kind's shape requires (`wanted`) or forbids. */
const shaped = (wanted: boolean, check: (value: unknown, path: string) => void) => (value: unknown, path: string) => {
  if (value === undefined) {
    if (wanted) refuse(path, "missing for its kind");
  } else if (!wanted) refuse(path, "not for its kind");
  else check(value, path);
};
/** A field that may be left out, one of `choices` when there; forbidden when there are none. */
const allowed = (choices: readonly string[]) => (value: unknown, path: string) =>
  optional(value, path, (given) => shaped(choices.length > 0, () => oneOf(given, path, choices))(given, path));
const yearNumber = (value: unknown, path: string) => {
  if (!Number.isInteger(value) || (value as number) < 2000 || (value as number) > 2100) refuse(path, "not a year");
};
const each = (value: unknown, path: string, check: (item: Value, path: string) => void) =>
  list(value, path).forEach((item, index) => check(object(item, `${path}[${index}]`), `${path}[${index}]`));

const country = (value: unknown, path: string) => {
  if (typeof value !== "string" || !COUNTRY.test(value)) refuse(path, "not a country code");
};

/** A source document: its kind, its platform exactly when its kind names one, and its year. */
const sourceDocument = (document: Value, path: string) =>
  exactly(document, path, {
    kind: (kind, where) => oneOf(kind, where, SOURCE_DOCUMENT_KINDS),
    place: (place, where) =>
      shaped(SOURCE_DOCUMENT_SHAPES[document.kind as FinanceSourceDocumentKind].place, identifier)(place, where),
    year: yearNumber,
  });

/** A declaration line, its blockers among the open questions `known`. */
const declarationLine = (line: Value, path: string, known: ReadonlySet<unknown>) => {
  const shape = () => DECLARATION_LINE_SHAPES[line.kind as FinanceDeclarationKind];
  exactly(line, path, {
    identifier,
    kind: (kind, where) => oneOf(kind, where, DECLARATION_KINDS),
    place: (place, where) => shaped(shape().place, identifier)(place, where),
    subject: (subject, where) =>
      shaped(shape().subjects.length > 0, () => oneOf(subject, where, shape().subjects))(subject, where),
    annex: (annex, where) => optional(annex, where, (given) => oneOf(given, where, ANNEXES)),
    table: (table, where) => optional(table, where, text),
    field: (field, where) => optional(field, where, text),
    sourceCountry: (code, where) => optional(code, where, country),
    counterpartCountry: (code, where) => optional(code, where, country),
    figures: (figures, where) =>
      each(figures, where, (figure, inner) =>
        fields(figure, inner, { kind: (kind, at) => oneOf(kind, at, FIGURE_KINDS), amountEur: decimal }),
      ),
    entries: (entries, where) =>
      optional(entries, where, (given) => {
        if (!Number.isInteger(given) || (given as number) < 1) refuse(where, "not a count");
      }),
    sourceDocuments: (documents, where) => {
      if (list(documents, where).length === 0) refuse(where, "no document");
      each(documents, where, sourceDocument);
    },
    blockedBy: (blockers, where) =>
      list(blockers, where).forEach((blocker, index) => {
        if (!known.has(blocker)) refuse(`${where}[${index}]`, "not an open question");
      }),
    confirm: (confirm, where) => {
      if (confirm !== true) refuse(where, "not true");
    },
  });
};

/** What a year's lines give: nothing to declare without a line, blocked when one waits on a question, else ready. */
const statusOf = (lines: readonly Value[]) =>
  lines.length === 0
    ? "nothing-to-declare"
    : lines.some((line) => (line.blockedBy as unknown[]).length > 0)
      ? "blocked"
      : "ready";

const price = (value: unknown, path: string) => {
  const given = object(value, path);
  if ("coingeckoId" in given) return identifier(given.coingeckoId, `${path}.coingeckoId`);
  fields(given, path, { lastKnownEur: decimal, at: date });
};

/**
 * Checks that a JSON value is a FinanceSummary this interface knows (version 2, every field of its type, each tax
 * year's status the one its declaration lines give, every blocker an open question; declaration lines, source
 * documents and open questions shaped as their kinds say, `DECLARATION_LINE_SHAPES`, `SOURCE_DOCUMENT_SHAPES` and
 * `OPEN_QUESTION_SHAPES`, with no field their type lacks, so a source kind it doesn't know or a sentence is refused) and holds
 * nothing that looks like a wallet address, an extended key, an account number or a transaction id
 * (`findSensitiveString`). It answers the value as a FinanceSummary, or throws a FinanceSummaryError naming only the
 * JSON path and the reason, never the value. The import and the Finance area both run it.
 *
 * @example
 * const summary = checkFinanceSummary(JSON.parse(text)); // throws "$.holdings[0].quantity: not a decimal"
 */
export function checkFinanceSummary(value: unknown): FinanceSummary {
  const summary = object(value, "$");
  if (summary.version !== 2) refuse("$.version", "an unknown version");
  const known = new Set(
    Array.isArray(summary.openQuestions)
      ? summary.openQuestions.map((question) => (question as Value | null)?.identifier)
      : [],
  );
  fields(summary, "$", {
    generatedAt: (given, path) => {
      if (typeof given !== "string" || !TIME.test(given) || Number.isNaN(Date.parse(given))) refuse(path, "not a time");
    },
    recordUntil: date,
    totals: (given, path) =>
      fields(object(given, path), path, {
        depositedEur: decimal,
        withdrawnEur: decimal,
        netInvestedEur: decimal,
        realizedResultEur: decimal,
      }),
    holdings: (given, path) =>
      each(given, path, (holding, at) =>
        fields(holding, at, {
          asset: text,
          kind: (kind, where) => oneOf(kind, where, ASSET_KINDS),
          place: identifier,
          network: (network, where) => optional(network, where, text),
          quantity: decimal,
          costEur: decimal,
          price,
        }),
      ),
    platforms: (given, path) =>
      each(given, path, (platform, at) =>
        fields(platform, at, {
          place: (place, where) =>
            fields(object(place, where), where, {
              identifier,
              kind: (kind, inner) => oneOf(kind, inner, PLACE_KINDS),
            }),
          depositedEur: decimal,
          withdrawnEur: decimal,
          from: date,
          until: date,
        }),
      ),
    transactions: (given, path) =>
      each(given, path, (transaction, at) =>
        fields(transaction, at, {
          id: text,
          date,
          kind: (kind, where) => oneOf(kind, where, TRANSACTION_KINDS),
          place: identifier,
          asset: text,
          quantity: decimal,
          valueEur: (amount, where) => optional(amount, where, decimal),
          feeEur: (amount, where) => optional(amount, where, decimal),
          counterpart: (counterpart, where) =>
            optional(counterpart, where, () =>
              fields(object(counterpart, where), where, {
                asset: (asset, inner) => optional(asset, inner, text),
                quantity: (quantity, inner) => optional(quantity, inner, decimal),
                place: (place, inner) => optional(place, inner, identifier),
              }),
            ),
        }),
      ),
    taxYears: (given, path) =>
      each(given, path, (year, at) =>
        fields(year, at, {
          year: yearNumber,
          crypto: (crypto, where) =>
            fields(object(crypto, where), where, {
              exemptGainEur: decimal,
              taxableGainEur: decimal,
              lossEur: decimal,
              sales: count,
            }),
          stocks: (stocks, where) =>
            fields(object(stocks, where), where, {
              gainEur: decimal,
              lossEur: decimal,
              dividendsEur: decimal,
              withheldTaxEur: decimal,
              sales: count,
            }),
          status: (status, where) => oneOf(status, where, YEAR_STATUSES),
          declaration: (declaration, where) => {
            const seen = new Set<unknown>();
            each(declaration, where, (line, inner) => {
              declarationLine(line, inner, known);
              if (seen.has(line.identifier)) refuse(`${inner}.identifier`, "not unique in its year");
              seen.add(line.identifier);
            });
            const given = statusOf(declaration as Value[]);
            if (year.status !== given) refuse(`${at}.status`, `not what its lines give (${given})`);
          },
        }),
      ),
    openQuestions: (given, path) =>
      each(given, path, (question, at) => {
        const shape = () => OPEN_QUESTION_SHAPES[question.kind as FinanceOpenQuestionKind];
        exactly(question, at, {
          identifier,
          kind: (kind, where) => oneOf(kind, where, OPEN_QUESTION_KINDS),
          place: (place, where) => shaped(shape().place, identifier)(place, where),
          channel: (channel, where) => allowed(shape().channels)(channel, where),
          date: (day, where) => optional(day, where, date),
          asset: (asset, where) => shaped(shape().asset, text)(asset, where),
          quantity: (quantity, where) => optional(quantity, where, decimal),
          amountEur: (amount, where) => optional(amount, where, decimal),
        });
      }),
  });
  const sensitive = findSensitiveString(summary);
  if (sensitive) refuse(sensitive, "looks like an address, a key, an account number or a transaction id");
  return summary as unknown as FinanceSummary;
}
