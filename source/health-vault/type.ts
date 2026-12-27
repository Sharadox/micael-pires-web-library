import type { AccountKeyRecord } from "@sharadox/end-to-end-encryption-web-library/account-key/type";
import type { FolderKeyWrap } from "@sharadox/end-to-end-encryption-web-library/folder-key/type";
import type { HealthDay, HealthPhoto, HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { HealthFormat, HealthStore, StoredItem } from "@sharadox/micael-pires-web-library/health-store/type";

/** The export file: every value already ciphertext, opened only with the recovery phrase. */
export type HealthExport = {
  format: HealthFormat;
  accountId: string;
  folderId: string;
  account: AccountKeyRecord;
  wrappedAccountKey: string;
  wrappedFolderKey: FolderKeyWrap;
  signingPublicKey: string;
  /** ISO time. */
  exportedAt: string;
  items: StoredItem[];
};

/** The vault as a page sees it before unlocking: nothing, or locked (and whether this device can open it alone). */
export type VaultSummary = { state: "empty" } | { state: "locked"; deviceUnlocked: boolean; lastExportedAt?: string };

/** Where a vault keeps things. */
export type VaultPlace = {
  store: HealthStore;
  /** For the device store (end-to-end-encryption-web-library's); the platform's IndexedDB by default. */
  indexedDB?: IDBFactory;
};

/** An unlocked vault: the keys in memory only, every read and write encrypted. */
export interface OpenVault {
  /** Every recorded day, oldest first. */
  readDays(): Promise<HealthDay[]>;
  writeDay(day: HealthDay): Promise<void>;
  readProfile(): Promise<HealthProfile | undefined>;
  writeProfile(profile: HealthProfile): Promise<void>;
  readPhoto(recipe: string): Promise<HealthPhoto | undefined>;
  writePhoto(photo: HealthPhoto): Promise<void>;
  deletePhoto(recipe: string): Promise<void>;
  /** The export file; remembers `now` as the last export. */
  exportData(now: string): Promise<HealthExport>;
  lastExportedAt(): Promise<string | undefined>;
  /** Keeps this device unlocked (a non-extractable device key in IndexedDB). */
  keepDeviceUnlocked(): Promise<void>;
  /** Forgets this device's unlock: the recovery phrase is needed next time. */
  forgetDevice(): Promise<void>;
  deviceUnlocked(): Promise<boolean>;
  /** Wraps the account key with a new recovery phrase; the old one stops working. */
  replaceRecoveryPhrase(phrase: string): Promise<void>;
  /** Forgets the keys held in memory. */
  lock(): void;
}
