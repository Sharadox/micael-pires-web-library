/**
 * A FinanceSummary that was refused: its message names only the JSON path and the reason, never the value (which
 * could be an address).
 *
 * @example
 * throw new FinanceSummaryError("$.version", "an unknown version"); // "$.version: an unknown version"
 */
export class FinanceSummaryError extends Error {
  /** Where in the JSON the refused value is (`$.holdings[0].quantity`). */
  readonly path: string;

  constructor(path: string, reason: string) {
    super(`${path}: ${reason}`);
    this.name = "FinanceSummaryError";
    this.path = path;
  }
}
