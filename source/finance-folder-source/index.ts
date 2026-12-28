import { createFolderClient } from "@sharadox/end-to-end-encryption-web-library/folder-client";
import { isFinanceFolder } from "@sharadox/micael-pires-web-library/finance-folder";
import { checkFinanceSummary } from "@sharadox/micael-pires-web-library/finance-summary-check";
import type { FolderFinanceSourceOptions } from "@sharadox/micael-pires-web-library/finance-folder-source/type";
import type { FinanceSource } from "@sharadox/micael-pires-web-library/finance-source/type";

/**
 * The owner's figures from the Finance folder: its one item, decrypted on the device with the unlocked account's keys
 * (end-to-end-encryption-web-library's folder client) and checked against the contract (`checkFinanceSummary`, which
 * refuses unknown versions and anything that looks like an address). `locked` without keys, `empty` without the
 * folder or its item; an item failing its signature or encryption check is never read (it throws).
 *
 * @example
 * const source = folderFinanceSource({ address: window.location.origin, identity: unlocked });
 */
export function folderFinanceSource({ address, identity, token, fetch }: FolderFinanceSourceOptions): FinanceSource {
  return {
    load: async () => {
      if (!identity) return { state: "locked" };
      const client = createFolderClient({
        address,
        identity,
        ...(token === undefined ? {} : { token }),
        ...(fetch === undefined ? {} : { fetch }),
      });
      const folder = (await client.folderList()).find(isFinanceFolder);
      if (!folder) return { state: "empty" };
      const { items } = await client.itemList({ folderId: folder.id });
      const item = items.find((entry) => !entry.deleted);
      if (!item) return { state: "empty" };
      if (!item.verified) throw new Error("The Finance item can't be verified");
      return { state: "ready", summary: checkFinanceSummary(item.content) };
    },
  };
}
