import type {
  FinanceDeclarationKind,
  FinanceDeclarationSubject,
} from "@sharadox/micael-pires-web-library/finance-summary/type";

/** What a kind of declaration line carries: whether it names its place, and the subjects it takes (none: no subject). */
export type FinanceDeclarationShape = {
  place: boolean;
  subjects: readonly FinanceDeclarationSubject[];
};

/**
 * Each kind of declaration line's shape: every kind names its platform but income paid in crypto (often from several
 * wallets) and crypto sent somewhere unknown; shares and funds sold, derivatives and income paid in crypto say what
 * exactly with a subject. `checkFinanceSummary` holds every line to it, and the interface words a line from it.
 *
 * @example
 * DECLARATION_LINE_SHAPES["security-sale"].subjects; // ["shares", "funds"]
 */
export const DECLARATION_LINE_SHAPES: Readonly<Record<FinanceDeclarationKind, FinanceDeclarationShape>> = {
  "crypto-held-long": { place: true, subjects: [] },
  "crypto-held-short": { place: true, subjects: [] },
  "security-sale": { place: true, subjects: ["shares", "funds"] },
  "derivative-result": {
    place: true,
    subjects: ["futures", "contracts-for-difference", "contract-for-difference-payments"],
  },
  dividend: { place: true, subjects: [] },
  "crypto-income": { place: false, subjects: ["interest", "staking"] },
  "crypto-disposal-unknown": { place: false, subjects: [] },
  "foreign-account": { place: true, subjects: [] },
};
