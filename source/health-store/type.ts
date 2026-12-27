import type { AccountKeyRecord } from "@sharadox/end-to-end-encryption-web-library/account-key/type";
import type { FolderKeyWrap } from "@sharadox/end-to-end-encryption-web-library/folder-key/type";
import type { ItemVersion } from "@sharadox/end-to-end-encryption-web-library/item-encrypt/type";

/** What an item holds: a day, the profile or a photo. Readable, like its id and size: never what is inside. */
export type StoredItemKind = "day" | "profile" | "photo";

/** One encrypted item as the store keeps it: a UUIDv7, its kind and its ciphertext (ready to upload unchanged). */
export type StoredItem = { id: string; kind: StoredItemKind; version: ItemVersion };

/** The format of the vault record and of an export file. */
export type HealthFormat = "micael-pires-health/v1";

/**
 * The keys of the owner's records, every secret one wrapped: the account record (public keys, private keys under the
 * account key), the account key under the recovery phrase, and the folder key wrapped to the account's own public key.
 */
export type VaultRecord = {
  format: HealthFormat;
  /** A UUIDv7 made at set-up, bound into every wrap. */
  accountId: string;
  /** A UUIDv7 made at set-up: the one local folder. */
  folderId: string;
  account: AccountKeyRecord;
  /** The account key wrapped by the recovery phrase. */
  wrappedAccountKey: string;
  /** The folder key (generation 1) wrapped to the account's encryption public key, signed by the account. */
  wrappedFolderKey: FolderKeyWrap;
  /**
   * "Keep This Device Unlocked": the Access id and the share of the device wrap (the wrapped account key and the
   * non-extractable device key are in end-to-end-encryption-web-library's device store). In v2 the share moves to the
   * server, so a lost device can be cut off.
   */
  device?: { accessId: string; share: string };
  /** When the records were last exported (ISO time). */
  lastExportedAt?: string;
};

/** Where the encrypted records are kept. v1 keeps them in the browser (IndexedDB); v2 swaps only this. */
export interface HealthStore {
  readVault(): Promise<VaultRecord | undefined>;
  writeVault(record: VaultRecord): Promise<void>;
  /** Every item, or every item of one kind. */
  listItems(kind?: StoredItemKind): Promise<StoredItem[]>;
  readItem(id: string): Promise<StoredItem | undefined>;
  writeItem(item: StoredItem): Promise<void>;
  deleteItem(id: string): Promise<void>;
  /** Removes the vault and every item. */
  clear(): Promise<void>;
}

/** Where the IndexedDB store lives. */
export type IndexedDatabaseHealthStoreOptions = {
  /** The platform's IndexedDB by default. */
  indexedDB?: IDBFactory;
  /** The database's name: `micael-pires-health` by default. */
  name?: string;
};
