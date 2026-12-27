import { IDBFactory } from "fake-indexeddb";
import { afterEach, expect, test, vi } from "vitest";
import { createRecoveryPhrase } from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { browserVaultApi } from "@sharadox/micael-pires-web-library/health-vault-browser";
import { createMemoryHealthStore } from "@sharadox/micael-pires-web-library/health-store";

afterEach(() => vi.unstubAllGlobals());

test("sets up, unlocks, unlocks on the device and imports through the browser's store", async () => {
  const indexedDB = new IDBFactory();
  const api = browserVaultApi({ store: createMemoryHealthStore(), indexedDB });
  expect(api.available()).toBe(true);
  expect(await api.summary()).toEqual({ state: "empty" });
  const phrase = createRecoveryPhrase();
  const vault = await api.setUp(phrase);
  await vault.keepDeviceUnlocked();
  const file = await vault.exportData("2026-12-27T05:00:00.000Z");
  vault.lock();
  expect((await api.summary()).state).toBe("locked");
  expect(await api.unlockOnDevice()).toBeDefined();
  expect(await api.unlock(phrase)).toBeDefined();
  const other = browserVaultApi({ store: createMemoryHealthStore(), indexedDB: new IDBFactory() });
  expect(await (await other.importFile(file, phrase)).lastExportedAt()).toBe("2026-12-27T05:00:00.000Z");
});

test("unavailable without IndexedDB or WebCrypto; the platform's IndexedDB by default", () => {
  vi.stubGlobal("indexedDB", new IDBFactory());
  expect(browserVaultApi().available()).toBe(true);
  vi.stubGlobal("indexedDB", undefined);
  expect(browserVaultApi().available()).toBe(false);
  vi.stubGlobal("indexedDB", new IDBFactory());
  vi.stubGlobal("crypto", {});
  expect(browserVaultApi().available()).toBe(false);
});
