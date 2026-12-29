import type { FinanceSourceDocumentKind } from "@sharadox/micael-pires-web-library/finance-summary/type";

/**
 * Whether each kind of source document names its platform: a ledger, a ledger export, a transaction history and an
 * account statement do; the public blockchains' wallet history, the record's manual entries and its tax report don't.
 * `checkFinanceSummary` holds every document to it.
 *
 * @example
 * SOURCE_DOCUMENT_SHAPES["account-statement"].place; // true
 */
export const SOURCE_DOCUMENT_SHAPES: Readonly<Record<FinanceSourceDocumentKind, { place: boolean }>> = {
  ledger: { place: true },
  "ledger-export": { place: true },
  "transaction-history": { place: true },
  "account-statement": { place: true },
  "blockchain-history": { place: false },
  "manual-entries": { place: false },
  "tax-report": { place: false },
};
