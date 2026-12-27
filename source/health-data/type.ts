import type { ReactNode } from "react";
import type { HealthDay, HealthPhoto, HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { HealthExport, OpenVault, VaultSummary } from "@sharadox/micael-pires-web-library/health-vault/type";

/** How the application reaches the encrypted records: the browser's vault by default, a fake in tests. */
export type HealthVaultApi = {
  /** Whether this browser can keep encrypted records at all (IndexedDB and WebCrypto). */
  available(): boolean;
  summary(): Promise<VaultSummary>;
  setUp(phrase: string): Promise<OpenVault>;
  /** Throws when the phrase doesn't open the records. */
  unlock(phrase: string): Promise<OpenVault>;
  unlockOnDevice(): Promise<OpenVault | undefined>;
  /** Throws when the file isn't an export the phrase opens. */
  importFile(file: HealthExport, phrase: string): Promise<OpenVault>;
};

/** Where the records are: still opening, impossible here, never set up, locked, or open. */
export type HealthDataStatus = "loading" | "unavailable" | "empty" | "locked" | "unlocked";

/** What every screen reads and does with the owner's records. */
export type HealthDataValue = {
  status: HealthDataStatus;
  /** Every recorded day by date (empty unless unlocked). */
  days: ReadonlyMap<string, HealthDay>;
  profile?: HealthProfile;
  lastExportedAt?: string;
  deviceUnlocked: boolean;
  /** The keys of changes still being saved (`<date>:<what>`). */
  pending: ReadonlySet<string>;
  /** The device's date (`yyyy-mm-dd`), "" until the page runs in the browser. */
  today: string;
  /** Opens the set-up dialog. */
  requestSetUp(): void;
  /** Opens the unlock dialog. */
  requestUnlock(): void;
  setUp(phrase: string, keepDevice: boolean): Promise<boolean>;
  /** `wrong` when the phrase doesn't open the records. */
  unlock(phrase: string, keepDevice: boolean): Promise<"done" | "wrong" | "failed">;
  lock(): void;
  /**
   * Changes a day at once (marked pending under `key`) and saves it; when saving fails the day goes back to what was
   * last saved and a notification says so. Answers whether it was saved.
   */
  changeDay(date: string, key: string, change: (day: HealthDay) => HealthDay, done?: string): Promise<boolean>;
  /** Saves the profile; `quiet` leaves the notifications to the caller (a panel that shows its own). */
  saveProfile(profile: HealthProfile, options?: { quiet?: boolean }): Promise<boolean>;
  /** Downloads the export file; answers whether it did. */
  exportData(): Promise<boolean>;
  importData(file: unknown, phrase: string): Promise<boolean>;
  setDeviceUnlocked(on: boolean): Promise<boolean>;
  replacePhrase(phrase: string): Promise<boolean>;
  readPhoto(recipe: string): Promise<HealthPhoto | undefined>;
  writePhoto(photo: HealthPhoto): Promise<boolean>;
  deletePhoto(recipe: string): Promise<boolean>;
};

export type HealthDataProviderProperties = {
  locale: HealthLocale;
  /** The browser's vault by default. */
  api?: HealthVaultApi;
  /** The device's date, for tests; the clock's by default. */
  today?: string;
  children: ReactNode;
};
