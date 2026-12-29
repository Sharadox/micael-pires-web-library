import { readAgentKeys } from "@sharadox/end-to-end-encryption-web-library/agent-key-file";
import { createFolderClient } from "@sharadox/end-to-end-encryption-web-library/folder-client";
import { FolderApiError } from "@sharadox/end-to-end-encryption-web-library/folder-api-error";
import { FINANCE_FOLDER_METADATA, isFinanceFolder } from "@sharadox/micael-pires-web-library/finance-folder";
import { checkFinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary-check";
import { FinanceSummaryError } from "@sharadox/micael-pires-web-library/finance-summary-error";
import type { FinanceImportOptions } from "@sharadox/micael-pires-web-library/finance-import/type";
import type { FinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary/type";

const SETTINGS = [
  "MICAEL_PIRES_APPLICATION_ADDRESS",
  "MICAEL_PIRES_FINANCE_IMPORT_TOKEN",
  "END_TO_END_ENCRYPTION_PRIVATE_KEY",
] as const;

const parse = (input: string): unknown => {
  try {
    return JSON.parse(input);
  } catch {
    throw new FinanceSummaryError("refused", "the input is not JSON");
  }
};

/**
 * The `micael-pires-finance-import` command: reads a FinanceSummary JSON (STDIN), checks it (`checkFinanceSummary`:
 * refusing an address, a key or an account number by its JSON path only), and writes it, end-to-end encrypted, as the
 * one item of the owner's "Finance" folder, as the import's artificial-intelligence Access. The first run makes the
 * folder, its key wrapped to the owner's account as well (the folder client does it for an Access); later runs
 * replace the item. It prints only counts, and answers the exit code. Its settings come only from the environment
 * (`sharadox with-credentials`): never arguments, never files.
 *
 * @example
 * // sharadox with-credentials sh -c 'micael-pires-finance-import < summary.json'
 * process.exitCode = await runFinanceImport({ input, environment: process.env, output: console.log, error: console.error });
 */
export async function runFinanceImport({
  input,
  environment,
  fetch,
  output,
  error,
}: FinanceImportOptions): Promise<number> {
  const missing = SETTINGS.find((name) => !environment[name]);
  if (missing) {
    error(`set ${missing} (through sharadox with-credentials)`);
    return 1;
  }
  let summary: FinanceSummary;
  try {
    summary = checkFinanceSummary(parse(input));
  } catch (refusal) {
    error(`refused: ${(refusal as FinanceSummaryError).message.replace(/^refused: /, "")}`);
    return 1;
  }
  try {
    const { identity } = readAgentKeys("finance-import", {
      environment: { END_TO_END_ENCRYPTION_PRIVATE_KEY: environment.END_TO_END_ENCRYPTION_PRIVATE_KEY },
    });
    if (identity.kind !== "access") {
      error("the keys are not an artificial-intelligence Access's");
      return 1;
    }
    const client = createFolderClient({
      address: environment.MICAEL_PIRES_APPLICATION_ADDRESS!,
      token: environment.MICAEL_PIRES_FINANCE_IMPORT_TOKEN!,
      identity,
      ...(fetch === undefined ? {} : { fetch }),
    });
    const existing = (await client.folderList()).find(isFinanceFolder);
    const folderId = existing?.id ?? (await client.folderCreate({ metadata: FINANCE_FOLDER_METADATA }));
    const item = existing ? (await client.itemList({ folderId })).items.find((entry) => !entry.deleted) : undefined;
    if (item) await client.itemWrite({ itemId: item.id, content: summary });
    else await client.itemCreate({ folderId, content: summary });
    output(
      JSON.stringify({
        folder: existing ? "updated" : "created",
        holdings: summary.holdings.length,
        platforms: summary.platforms.length,
        transactions: summary.transactions.length,
        taxYears: summary.taxYears.length,
        openQuestions: summary.openQuestions.length,
      }),
    );
    return 0;
  } catch (failure) {
    error(
      failure instanceof FolderApiError
        ? `the application refused: ${failure.status} ${failure.reason}`
        : `failed: ${(failure as Error).message}`,
    );
    return 1;
  }
}
