/** The Finance folder's metadata: the import makes it with this, the area finds it by it. */
export const FINANCE_FOLDER_METADATA = { name: "Finance" } as const;

/**
 * Whether a folder is the Finance folder (its decrypted metadata names it so).
 *
 * @example
 * (await client.folderList()).find(isFinanceFolder);
 */
export function isFinanceFolder({ metadata }: { metadata: unknown }): boolean {
  return (
    metadata !== null &&
    typeof metadata === "object" &&
    (metadata as { name?: unknown }).name === FINANCE_FOLDER_METADATA.name
  );
}
