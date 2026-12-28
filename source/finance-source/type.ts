import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";

/**
 * What a Finance source has: `locked` (the account's keys aren't open on this device), `empty` (nothing imported
 * yet), or `ready` with the summary.
 */
export type FinanceLoad = { state: "locked" } | { state: "empty" } | { state: "ready"; summary: FinanceSummary };

/** Where the Finance area reads the owner's figures: the Finance folder, or the made-up sample on development. */
export type FinanceSource = {
  /** Reads the figures; it throws when they can't be read (a server refusal, an item failing its check). */
  load: () => Promise<FinanceLoad>;
  /** Made-up figures: the interface labels everything "Sample Data". */
  sample?: boolean;
};
