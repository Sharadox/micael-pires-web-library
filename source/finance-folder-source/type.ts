import type { FolderIdentity } from "@sharadox/end-to-end-encryption-web-library/folder-client/type";

export type FolderFinanceSourceOptions = {
  /** The application's origin (`https://application.micaelpires.com`). */
  address: string;
  /** The unlocked account's identity and keys; null while they are locked. */
  identity: FolderIdentity | null;
  /** An Access token; left out in the browser, which signs in by cookie. */
  token?: string;
  /** The `fetch` to use (the platform's by default). */
  fetch?: typeof fetch;
};
