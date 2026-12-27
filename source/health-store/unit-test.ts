import { IDBFactory } from "fake-indexeddb";
import { describe, expect, test } from "vitest";
import {
  createIndexedDatabaseHealthStore,
  createMemoryHealthStore,
} from "@sharadox/micael-pires-web-library/health-store";
import type { HealthStore, StoredItem, VaultRecord } from "@sharadox/micael-pires-web-library/health-store/type";

const VAULT: VaultRecord = {
  format: "micael-pires-health/v1",
  accountId: "account",
  folderId: "folder",
  account: { generation: 1, encryptionPublicKey: "e", signingPublicKey: "s", privateKeyCiphertext: "p" },
  wrappedAccountKey: "w",
  wrappedFolderKey: { wrappedKey: "k", signature: "g" },
};
const version = { wrappedKey: "a", contentCiphertext: "b", signature: "c", signingPublicKey: "d" };
const day: StoredItem = { id: "1", kind: "day", version };
const profile: StoredItem = { id: "2", kind: "profile", version };

const stores: [string, () => HealthStore][] = [
  ["IndexedDB", () => createIndexedDatabaseHealthStore({ indexedDB: new IDBFactory() })],
  ["memory", () => createMemoryHealthStore()],
];

describe.each(stores)("the %s store", (_name, make) => {
  test("keeps the vault record, the items by kind, and clears everything", async () => {
    const store = make();
    expect(await store.readVault()).toBeUndefined();
    expect(await store.listItems()).toEqual([]);
    await store.writeVault(VAULT);
    expect(await store.readVault()).toEqual(VAULT);
    await store.writeItem(day);
    await store.writeItem(profile);
    expect(await store.readItem("1")).toEqual(day);
    expect(await store.readItem("missing")).toBeUndefined();
    expect((await store.listItems()).map((item) => item.id).sort()).toEqual(["1", "2"]);
    expect(await store.listItems("profile")).toEqual([profile]);
    await store.writeItem({ ...day, kind: "day", version: { ...version, signature: "new" } });
    expect((await store.readItem("1"))!.version.signature).toBe("new");
    await store.deleteItem("1");
    expect(await store.listItems("day")).toEqual([]);
    await store.clear();
    expect(await store.readVault()).toBeUndefined();
    expect(await store.listItems()).toEqual([]);
  });

  test("gives copies, so changing what it gave changes nothing stored", async () => {
    const store = make();
    await store.writeItem(day);
    const read = (await store.readItem("1"))!;
    (read.version as { signature: string }).signature = "changed";
    expect((await store.readItem("1"))!.version.signature).toBe("c");
  });
});

test("the IndexedDB store opens the platform's IndexedDB by default under its name", async () => {
  const factory = new IDBFactory();
  const original = globalThis.indexedDB;
  Object.defineProperty(globalThis, "indexedDB", { value: factory, configurable: true });
  try {
    await createIndexedDatabaseHealthStore().writeItem(day);
    expect((await factory.databases()).map((database) => database.name)).toEqual(["micael-pires-health"]);
    await createIndexedDatabaseHealthStore({ name: "other" }).writeVault(VAULT);
    expect(await createIndexedDatabaseHealthStore({ name: "other" }).readVault()).toEqual(VAULT);
  } finally {
    Object.defineProperty(globalThis, "indexedDB", { value: original, configurable: true });
  }
});

test("without IndexedDB, every call refuses", async () => {
  const original = globalThis.indexedDB;
  Object.defineProperty(globalThis, "indexedDB", { value: undefined, configurable: true });
  try {
    await expect(createIndexedDatabaseHealthStore().readVault()).rejects.toThrow("no IndexedDB here");
  } finally {
    Object.defineProperty(globalThis, "indexedDB", { value: original, configurable: true });
  }
});

test("a database that can't open, or a request that fails, refuses with the browser's error", async () => {
  const failing = {
    open: () => {
      const request = { error: new Error("blocked") } as unknown as IDBOpenDBRequest;
      queueMicrotask(() => request.onerror!(new Event("error")));
      return request;
    },
  } as unknown as IDBFactory;
  await expect(createIndexedDatabaseHealthStore({ indexedDB: failing }).listItems()).rejects.toThrow("blocked");

  const failingRequest = () => {
    const request = { error: new Error("quota") } as unknown as IDBRequest;
    queueMicrotask(() => request.onerror!(new Event("error")));
    return request;
  };
  let closed = false;
  const database = {
    transaction: () => ({ objectStore: () => ({ get: failingRequest }) }),
    close: () => {
      closed = true;
    },
  };
  const opening = {
    open: () => {
      const request = { result: database } as unknown as IDBOpenDBRequest;
      queueMicrotask(() => request.onsuccess!(new Event("success")));
      return request;
    },
  } as unknown as IDBFactory;
  await expect(createIndexedDatabaseHealthStore({ indexedDB: opening }).readVault()).rejects.toThrow("quota");
  expect(closed).toBe(true);
});
