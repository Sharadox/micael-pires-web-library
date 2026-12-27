import { IDBFactory } from "fake-indexeddb";
import { beforeEach, describe, expect, test } from "vitest";
import { createRecoveryPhrase } from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { readDeviceRecord, writeDeviceRecord } from "@sharadox/end-to-end-encryption-web-library/device-store";
import {
  createIndexedDatabaseHealthStore,
  createMemoryHealthStore,
} from "@sharadox/micael-pires-web-library/health-store";
import type { HealthStore, StoredItem } from "@sharadox/micael-pires-web-library/health-store/type";
import {
  checkHealthExport,
  importVault,
  readVaultSummary,
  setUpVault,
  unlockVault,
  unlockVaultOnDevice,
} from "@sharadox/micael-pires-web-library/health-vault";
import type { HealthExport } from "@sharadox/micael-pires-web-library/health-vault/type";
import type { HealthDay, HealthPhoto, HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import { VaultImportError, VaultLockedError, VaultReadError } from "@sharadox/micael-pires-web-library/vault-error";

const day = (date: string, pain = 0): HealthDay => ({
  version: 1,
  date,
  training: {
    date,
    sessions: { "push-a": { sets: { "push-up": [{ done: true, amount: 12 }] }, done: true, pain, effort: 6 } },
    runs: [],
  },
  nutrition: { date, meals: { breakfast: { recipe: "porridge", servings: 1, done: true } }, habits: { water: true } },
  body: { weightKilograms: 70.5 },
});
const profile: HealthProfile = {
  version: 1,
  programStartDate: "2026-12-28",
  nutrition: {
    birthDate: "1990-01-15",
    sex: "male",
    heightCentimeters: 180,
    weightKilograms: 70,
    activityFactor: 1.4,
    trainingKilocalories: 300,
    goal: "maintain",
    diet: "vegan",
  },
};
const photo = (recipe: string, data = "AAEC"): HealthPhoto => ({
  version: 1,
  recipe,
  type: "image/jpeg",
  data,
  createdAt: "2026-12-27T05:00:00.000Z",
});

/** One character of a ciphertext's encrypted part changed for another. */
const tamper = (sealed: string) => {
  const parts = sealed.split(".");
  const last = parts.at(-1)!;
  const middle = Math.floor(last.length / 2);
  parts[parts.length - 1] = `${last.slice(0, middle)}${last[middle] === "A" ? "B" : "A"}${last.slice(middle + 1)}`;
  return parts.join(".");
};

let indexedDB: IDBFactory;
let store: HealthStore;
let phrase: string;
beforeEach(() => {
  indexedDB = new IDBFactory();
  store = createIndexedDatabaseHealthStore({ indexedDB });
  phrase = createRecoveryPhrase();
});

describe("setting up and unlocking", () => {
  test("round trip: set up, write a day, lock, unlock with the phrase, read the same day", async () => {
    expect(await readVaultSummary({ store })).toEqual({ state: "empty" });
    const vault = await setUpVault({ store, indexedDB, phrase });
    expect(await vault.readDays()).toEqual([]);
    await vault.writeDay(day("2026-12-28"));
    vault.lock();
    expect(await readVaultSummary({ store })).toEqual({ state: "locked", deviceUnlocked: false });
    const opened = await unlockVault({ store, indexedDB, phrase: `  ${phrase.toUpperCase()}  ` });
    expect(await opened.readDays()).toEqual([day("2026-12-28")]);
  });

  test("only ciphertext is stored: no record's words are readable", async () => {
    const memory = createMemoryHealthStore();
    const vault = await setUpVault({ store: memory, phrase });
    await vault.writeDay(day("2026-12-28"));
    await vault.writeProfile(profile);
    const stored = JSON.stringify([await memory.readVault(), await memory.listItems()]);
    for (const word of ["push-up", "porridge", "1990-01-15", "2026-12-28", "70.5", phrase.split(" ")[0]!]) {
      expect(stored).not.toContain(`"${word}`);
    }
    expect((await memory.listItems()).map((item) => item.kind).sort()).toEqual(["day", "profile"]);
  });

  test("a wrong phrase, or something that isn't a phrase, is refused", async () => {
    await setUpVault({ store, phrase });
    await expect(unlockVault({ store, phrase: createRecoveryPhrase() })).rejects.toThrow(VaultLockedError);
    await expect(unlockVault({ store, phrase: "not a phrase" })).rejects.toThrow(
      "The recovery phrase doesn't open these records.",
    );
  });

  test("unlocking with nothing set up says so", async () => {
    await expect(unlockVault({ store, phrase })).rejects.toThrow("These records aren't set up yet.");
  });

  test("set-up refuses a bad phrase and never overwrites records already there", async () => {
    await expect(setUpVault({ store, phrase: "one two three" })).rejects.toThrow(
      "That isn't a 24-word recovery phrase.",
    );
    await setUpVault({ store, phrase });
    await expect(setUpVault({ store, phrase: createRecoveryPhrase() })).rejects.toThrow(
      "These records are already set up.",
    );
  });

  test("days are kept one item per date, rewritten in place, oldest first", async () => {
    const vault = await setUpVault({ store, phrase });
    await Promise.all([vault.writeDay(day("2026-12-29")), vault.writeDay(day("2026-12-28"))]);
    await vault.writeDay(day("2026-12-29", 5));
    expect((await store.listItems("day")).length).toBe(2);
    expect((await vault.readDays()).map((item) => [item.date, item.training.sessions["push-a"]!.pain])).toEqual([
      ["2026-12-28", 0],
      ["2026-12-29", 5],
    ]);
    const again = await unlockVault({ store, phrase });
    await again.writeDay(day("2026-12-29", 2));
    expect((await store.listItems("day")).length).toBe(2);
    expect((await again.readDays()).at(-1)!.training.sessions["push-a"]!.pain).toBe(2);
  });

  test("a failed write doesn't stop the next one", async () => {
    let fail = true;
    const memory = createMemoryHealthStore();
    const flaky: HealthStore = {
      ...memory,
      writeItem: async (item) => {
        if (fail) throw new Error("disk full");
        await memory.writeItem(item);
      },
    };
    const vault = await setUpVault({ store: flaky, phrase });
    await expect(vault.writeDay(day("2026-12-28"))).rejects.toThrow("disk full");
    fail = false;
    await vault.writeDay(day("2026-12-28"));
    expect(await vault.readDays()).toHaveLength(1);
  });
});

describe("the profile and the photos", () => {
  test("one profile, written again in place", async () => {
    const vault = await setUpVault({ store, phrase });
    expect(await vault.readProfile()).toBeUndefined();
    await vault.writeProfile(profile);
    await vault.writeProfile({ ...profile, programStartDate: "2027-01-04" });
    expect(await store.listItems("profile")).toHaveLength(1);
    const again = await unlockVault({ store, phrase });
    expect((await again.readProfile())!.programStartDate).toBe("2027-01-04");
  });

  test("one photo per recipe: added, replaced, read after unlocking, deleted", async () => {
    const vault = await setUpVault({ store, phrase });
    expect(await vault.readPhoto("porridge")).toBeUndefined();
    await vault.writePhoto(photo("porridge"));
    await vault.writePhoto(photo("stew"));
    await vault.writePhoto(photo("porridge", "BBBB"));
    expect(await store.listItems("photo")).toHaveLength(2);
    const again = await unlockVault({ store, phrase });
    expect((await again.readPhoto("porridge"))!.data).toBe("BBBB");
    await again.deletePhoto("porridge");
    await again.deletePhoto("missing");
    expect(await again.readPhoto("porridge")).toBeUndefined();
    expect((await again.readPhoto("stew"))!.data).toBe("AAEC");
    expect(await store.listItems("photo")).toHaveLength(1);
  });
});

describe("tampering", () => {
  const changed = async (kind: StoredItem["kind"], field: "contentCiphertext" | "signature" | "wrappedKey") => {
    const [item] = await store.listItems(kind);
    await store.writeItem({ ...item!, version: { ...item!.version, [field]: tamper(item!.version[field]) } });
  };

  test("a changed byte in a day's ciphertext fails to read", async () => {
    const vault = await setUpVault({ store, phrase });
    await vault.writeDay(day("2026-12-28"));
    await changed("day", "contentCiphertext");
    const opened = await unlockVault({ store, phrase });
    await expect(opened.readDays()).rejects.toThrow(VaultReadError);
  });

  test("a changed signature or wrapped key fails too, for a profile and a photo", async () => {
    const vault = await setUpVault({ store, phrase });
    await vault.writeProfile(profile);
    await vault.writePhoto(photo("porridge"));
    await changed("profile", "signature");
    await changed("photo", "wrappedKey");
    const opened = await unlockVault({ store, phrase });
    await expect(opened.readProfile()).rejects.toThrow(VaultReadError);
    await expect(opened.readPhoto("porridge")).rejects.toThrow(VaultReadError);
  });

  test("an item signed by another key is refused", async () => {
    const other = createMemoryHealthStore();
    const stranger = await setUpVault({ store: other, phrase: createRecoveryPhrase() });
    await stranger.writeDay(day("2026-12-28"));
    const vault = await setUpVault({ store, phrase });
    await store.writeItem((await other.listItems("day"))[0]!);
    await expect(vault.readDays()).rejects.toThrow(VaultReadError);
  });

  test("an item whose content isn't a record of its kind is refused", async () => {
    const vault = await setUpVault({ store, phrase });
    await vault.writeProfile(profile);
    await vault.writePhoto(photo("porridge"));
    await vault.writeDay(day("2026-12-28"));
    // Each item's ciphertext moved under another kind: it opens, but holds the wrong thing.
    const [profileItem] = await store.listItems("profile");
    const [photoItem] = await store.listItems("photo");
    const [dayItem] = await store.listItems("day");
    await store.writeItem({ ...profileItem!, kind: "day" });
    await store.writeItem({ ...dayItem!, kind: "photo" });
    await store.writeItem({ ...photoItem!, kind: "profile" });
    const opened = await unlockVault({ store, phrase });
    await expect(opened.readDays()).rejects.toThrow(VaultReadError);
    await expect(opened.readProfile()).rejects.toThrow(VaultReadError);
    await expect(opened.readPhoto("porridge")).rejects.toThrow(VaultReadError);
  });

  test("a vault record whose folder wrap was changed doesn't open", async () => {
    await setUpVault({ store, phrase });
    const record = (await store.readVault())!;
    await store.writeVault({
      ...record,
      wrappedFolderKey: { ...record.wrappedFolderKey, signature: tamper(record.wrappedFolderKey.signature) },
    });
    await expect(unlockVault({ store, phrase })).rejects.toThrow(VaultLockedError);
  });
});

describe("this device", () => {
  test("kept unlocked, it opens without the phrase; forgotten, it needs the phrase again", async () => {
    expect(await unlockVaultOnDevice({ store, indexedDB })).toBeUndefined();
    const vault = await setUpVault({ store, indexedDB, phrase });
    await vault.writeDay(day("2026-12-28"));
    expect(await unlockVaultOnDevice({ store, indexedDB })).toBeUndefined();
    expect(await vault.deviceUnlocked()).toBe(false);
    await vault.keepDeviceUnlocked();
    expect(await vault.deviceUnlocked()).toBe(true);
    expect(await readVaultSummary({ store })).toEqual({ state: "locked", deviceUnlocked: true });
    vault.lock();
    const opened = (await unlockVaultOnDevice({ store, indexedDB }))!;
    expect(await opened.readDays()).toEqual([day("2026-12-28")]);
    await opened.forgetDevice();
    expect(await opened.deviceUnlocked()).toBe(false);
    expect(await unlockVaultOnDevice({ store, indexedDB })).toBeUndefined();
    const record = (await store.readVault())!;
    expect(await readDeviceRecord(record.accountId, { indexedDB })).toBeUndefined();
  });

  test("a device record from another Access, or one that no longer opens, is ignored", async () => {
    const vault = await setUpVault({ store, indexedDB, phrase });
    await vault.keepDeviceUnlocked();
    const record = (await store.readVault())!;
    const device = (await readDeviceRecord(record.accountId, { indexedDB }))!;
    await writeDeviceRecord({ ...device, accessId: "another" }, { indexedDB });
    expect(await unlockVaultOnDevice({ store, indexedDB })).toBeUndefined();
    await writeDeviceRecord({ ...device, wrappedKey: tamper(device.wrappedKey) }, { indexedDB });
    expect(await unlockVaultOnDevice({ store, indexedDB })).toBeUndefined();
    await writeDeviceRecord(device, { indexedDB });
    expect(await unlockVaultOnDevice({ store, indexedDB })).toBeDefined();
  });
});

describe("export and import", () => {
  const exported = async () => {
    const vault = await setUpVault({ store, indexedDB, phrase });
    await vault.writeDay(day("2026-12-28"));
    await vault.writeDay(day("2026-12-29", 3));
    await vault.writeProfile(profile);
    await vault.writePhoto(photo("porridge"));
    expect(await vault.lastExportedAt()).toBeUndefined();
    const file = await vault.exportData("2026-12-30T05:00:00.000Z");
    expect(await vault.lastExportedAt()).toBe("2026-12-30T05:00:00.000Z");
    expect(await readVaultSummary({ store })).toEqual({
      state: "locked",
      deviceUnlocked: false,
      lastExportedAt: "2026-12-30T05:00:00.000Z",
    });
    // Through JSON, like a downloaded file.
    return JSON.parse(JSON.stringify(file)) as HealthExport;
  };

  test("an export opens in a fresh store with the phrase, with every record", async () => {
    const file = await exported();
    expect(file.format).toBe("micael-pires-health/v1");
    expect(file.items).toHaveLength(4);
    expect(checkHealthExport(file)).toBe(true);
    const fresh = createIndexedDatabaseHealthStore({ indexedDB: new IDBFactory() });
    const vault = await importVault({ store: fresh, file, phrase });
    expect((await vault.readDays()).map((item) => item.date)).toEqual(["2026-12-28", "2026-12-29"]);
    expect(await vault.readProfile()).toEqual(profile);
    expect((await vault.readPhoto("porridge"))!.data).toBe("AAEC");
    expect(await vault.lastExportedAt()).toBe("2026-12-30T05:00:00.000Z");
    await expect((await unlockVault({ store: fresh, phrase })).readDays()).resolves.toHaveLength(2);
  });

  test("importing replaces what was there and forgets this device's unlock", async () => {
    const file = await exported();
    const target = createIndexedDatabaseHealthStore({ indexedDB: new IDBFactory() });
    const deviceFactory = new IDBFactory();
    const before = await setUpVault({ store: target, indexedDB: deviceFactory, phrase: createRecoveryPhrase() });
    await before.writeDay(day("2025-01-01"));
    await before.keepDeviceUnlocked();
    const oldAccount = (await target.readVault())!.accountId;
    const vault = await importVault({ store: target, indexedDB: deviceFactory, file, phrase });
    expect((await vault.readDays()).map((item) => item.date)).toEqual(["2026-12-28", "2026-12-29"]);
    expect(await vault.deviceUnlocked()).toBe(false);
    expect(await readDeviceRecord(oldAccount, { indexedDB: deviceFactory })).toBeUndefined();
  });

  test("a wrong phrase, a tampered item or a bad file is refused, and the store is left as it was", async () => {
    const file = await exported();
    const target = createMemoryHealthStore();
    const kept = await setUpVault({ store: target, phrase });
    await kept.writeDay(day("2025-01-01"));
    const snapshot = JSON.stringify([await target.readVault(), await target.listItems()]);

    await expect(importVault({ store: target, file, phrase: createRecoveryPhrase() })).rejects.toThrow(
      VaultLockedError,
    );
    const item = file.items[0]!;
    const tampered = {
      ...file,
      items: [{ ...item, version: { ...item.version, contentCiphertext: tamper(item.version.contentCiphertext) } }],
    };
    await expect(importVault({ store: target, file: tampered, phrase })).rejects.toThrow(VaultImportError);
    await expect(
      importVault({ store: target, file: { ...file, format: "other" } as unknown as HealthExport, phrase }),
    ).rejects.toThrow("This file isn't an export of these records.");
    await expect(
      importVault({
        store: target,
        file: {
          ...file,
          wrappedFolderKey: { ...file.wrappedFolderKey, signature: tamper(file.wrappedFolderKey.signature) },
        },
        phrase,
      }),
    ).rejects.toThrow(VaultImportError);
    expect(JSON.stringify([await target.readVault(), await target.listItems()])).toBe(snapshot);
  });

  test("the export file's shape is checked", () => {
    const valid = {
      format: "micael-pires-health/v1",
      accountId: "a",
      folderId: "f",
      account: { generation: 1, encryptionPublicKey: "e", signingPublicKey: "s", privateKeyCiphertext: "p" },
      wrappedAccountKey: "w",
      wrappedFolderKey: { wrappedKey: "k", signature: "g" },
      signingPublicKey: "s",
      exportedAt: "2026-12-30T05:00:00.000Z",
      items: [
        {
          id: "1",
          kind: "day",
          version: { wrappedKey: "a", contentCiphertext: "b", signature: "c", signingPublicKey: "d" },
        },
      ],
    };
    expect(checkHealthExport(valid)).toBe(true);
    for (const value of [
      null,
      "text",
      { ...valid, format: "micael-pires-health/v2" },
      { ...valid, accountId: 1 },
      { ...valid, account: null },
      { ...valid, account: { ...valid.account, generation: "1" } },
      { ...valid, account: { ...valid.account, privateKeyCiphertext: 7 } },
      { ...valid, wrappedFolderKey: { wrappedKey: "k" } },
      { ...valid, items: "none" },
      { ...valid, items: [null] },
      { ...valid, items: [{ ...valid.items[0], kind: "note" }] },
      { ...valid, items: [{ ...valid.items[0], version: { ...valid.items[0]!.version, signature: 2 } }] },
      { ...valid, items: [{ ...valid.items[0], version: null }] },
    ]) {
      expect(checkHealthExport(value)).toBe(false);
    }
  });
});

describe("the phrase and locking", () => {
  test("a new recovery phrase opens the records; the old one stops", async () => {
    const vault = await setUpVault({ store, phrase });
    const next = createRecoveryPhrase();
    await expect(vault.replaceRecoveryPhrase("too short")).rejects.toThrow("That isn't a 24-word recovery phrase.");
    await vault.replaceRecoveryPhrase(next);
    await expect(unlockVault({ store, phrase })).rejects.toThrow(VaultLockedError);
    await expect(unlockVault({ store, phrase: next })).resolves.toBeDefined();
  });

  test("once locked, every call refuses", async () => {
    const vault = await setUpVault({ store, indexedDB, phrase });
    vault.lock();
    vault.lock();
    const calls = [
      () => vault.readDays(),
      () => vault.writeDay(day("2026-12-28")),
      () => vault.readProfile(),
      () => vault.writeProfile(profile),
      () => vault.readPhoto("porridge"),
      () => vault.writePhoto(photo("porridge")),
      () => vault.deletePhoto("porridge"),
      () => vault.exportData("2026-12-30T05:00:00.000Z"),
      () => vault.lastExportedAt(),
      () => vault.keepDeviceUnlocked(),
      () => vault.forgetDevice(),
      () => vault.deviceUnlocked(),
      () => vault.replaceRecoveryPhrase(createRecoveryPhrase()),
    ];
    for (const call of calls) await expect(call()).rejects.toThrow("These records are locked.");
  });
});
