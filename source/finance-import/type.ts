export type FinanceImportOptions = {
  /** The FinanceSummary JSON, as read from STDIN. */
  input: string;
  /**
   * `MICAEL_PIRES_APPLICATION_ADDRESS`, `MICAEL_PIRES_FINANCE_IMPORT_TOKEN` (the artificial-intelligence Access
   * token) and `END_TO_END_ENCRYPTION_PRIVATE_KEY` (the agent's keys): from the environment only, never arguments.
   */
  environment: Readonly<Record<string, string | undefined>>;
  /** The `fetch` to use (the platform's by default). */
  fetch?: typeof fetch;
  /** Writes one line of output (the counts). */
  output: (line: string) => void;
  /** Writes one line of error (never a value of the summary or a secret). */
  error: (line: string) => void;
};
