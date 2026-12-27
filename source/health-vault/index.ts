import { accountSigner, createAccount, openAccount } from "@sharadox/end-to-end-encryption-web-library/account-key";
import type { UnlockedAccount } from "@sharadox/end-to-end-encryption-web-library/account-key/type";
import {
  createDeviceKey,
  unwrapAccountKeyOnDevice,
  wrapAccountKeyForDevice,
} from "@sharadox/end-to-end-encryption-web-library/device-key";
import {
  deleteDeviceRecord,
  readDeviceRecord,
  writeDeviceRecord,
} from "@sharadox/end-to-end-encryption-web-library/device-store";
import {
  createFolderKey,
  folderMember,
  openFolderKey,
  wrapFolderKey,
} from "@sharadox/end-to-end-encryption-web-library/folder-key";
import { decryptItem, encryptItem } from "@sharadox/end-to-end-encryption-web-library/item-encrypt";
import {
  checkRecoveryPhrase,
  normalizeRecoveryPhrase,
  unwrapAccountKeyWithRecoveryPhrase,
  wrapAccountKeyWithRecoveryPhrase,
} from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { uuidVersion7 } from "@sharadox/web-library/identifier/uuid-version-7";
import type { HealthDay, HealthPhoto, HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { StoredItem, StoredItemKind, VaultRecord } from "@sharadox/micael-pires-web-library/health-store/type";
import type {
  HealthExport,
  OpenVault,
  VaultPlace,
  VaultSummary,
} from "@sharadox/micael-pires-web-library/health-vault/type";
import { VaultImportError, VaultLockedError, VaultReadError } from "@sharadox/micael-pires-web-library/vault-error";

const FORMAT = "micael-pires-health/v1";
/** The one local folder's key generation. */
const GENERATION = 1;
const NOT_A_PHRASE = "That isn't a 24-word recovery phrase.";

type Record = { [key: string]: unknown };
const isObject = (value: unknown): value is Record => typeof value === "object" && value !== null;
const areStrings = (value: Record, keys: string[]) => keys.every((key) => typeof value[key] === "string");

/** Whether decrypted content is a record of its kind. */
const SHAPE: { [Kind in StoredItemKind]: (value: Record) => boolean } = {
  day: (value) => typeof value.date === "string" && isObject(value.training) && isObject(value.nutrition),
  profile: (value) => typeof value.programStartDate === "string" && isObject(value.nutrition),
  photo: (value) => areStrings(value, ["recipe", "type", "data", "createdAt"]),
};

/**
 * Whether a value (a parsed file) has an export's shape: every field there, of its type. It says nothing of whether it
 * opens: `importVault` checks that.
 *
 * @example
 * const file: unknown = JSON.parse(await chosen.text());
 * if (!checkHealthExport(file)) notify("That isn't an export.");
 */
export function checkHealthExport(value: unknown): value is HealthExport {
  if (!isObject(value) || value.format !== FORMAT) return false;
  if (!areStrings(value, ["accountId", "folderId", "wrappedAccountKey", "signingPublicKey", "exportedAt"]))
    return false;
  const { account, wrappedFolderKey, items } = value;
  if (!isObject(account) || typeof account.generation !== "number") return false;
  if (!areStrings(account, ["encryptionPublicKey", "signingPublicKey", "privateKeyCiphertext"])) return false;
  if (!isObject(wrappedFolderKey) || !areStrings(wrappedFolderKey, ["wrappedKey", "signature"])) return false;
  return (
    Array.isArray(items) &&
    items.every(
      (item) =>
        isObject(item) &&
        typeof item.id === "string" &&
        typeof item.kind === "string" &&
        item.kind in SHAPE &&
        isObject(item.version) &&
        areStrings(item.version, ["wrappedKey", "contentCiphertext", "signature", "signingPublicKey"]),
    )
  );
}

/**
 * What a page may know before unlocking: whether records exist, whether this device keeps them unlocked, and when they
 * were last exported.
 *
 * @example
 * const summary = await readVaultSummary({ store });
 * if (summary.state === "empty") showSetUp();
 */
export async function readVaultSummary({ store }: VaultPlace): Promise<VaultSummary> {
  const record = await store.readVault();
  if (!record) return { state: "empty" };
  return {
    state: "locked",
    deviceUnlocked: record.device !== undefined,
    ...(record.lastExportedAt ? { lastExportedAt: record.lastExportedAt } : {}),
  };
}

/** The account and the folder key, opened from a record with the account key. */
const openKeys = async (record: VaultRecord, accountKey: Uint8Array) => {
  const account = await openAccount({ record: record.account, accountKey, accountId: record.accountId });
  const folderKey = await openFolderKey({
    wrap: record.wrappedFolderKey,
    folderId: record.folderId,
    generation: GENERATION,
    member: folderMember(account),
    signerPublicKey: account.keypairs.signing.publicKey,
  });
  return { account, folderKey };
};

/** The account key, unwrapped by the phrase: a phrase that isn't one, or the wrong one, keeps the records locked. */
const unwrapWithPhrase = async (record: { wrappedAccountKey: string; accountId: string }, phrase: string) => {
  if (!checkRecoveryPhrase(phrase)) throw new VaultLockedError();
  try {
    return await unwrapAccountKeyWithRecoveryPhrase({
      wrappedKey: record.wrappedAccountKey,
      phrase: normalizeRecoveryPhrase(phrase),
      accountId: record.accountId,
    });
  } catch {
    throw new VaultLockedError();
  }
};

/** Opens one item, checking its signature (only the account's own key is trusted) and that it holds its kind. */
const openItem = async <Content>(
  item: StoredItem,
  keys: { record: VaultRecord; folderKey: Uint8Array },
): Promise<Content> => {
  let content: unknown;
  try {
    content = await decryptItem({
      version: item.version,
      folderId: keys.record.folderId,
      folderKey: keys.folderKey,
      generation: GENERATION,
      itemId: item.id,
      isTrustedSigner: (key) => key === keys.record.account.signingPublicKey,
    });
  } catch {
    throw new VaultReadError(item.id);
  }
  if (!isObject(content) || content.version !== 1 || !SHAPE[item.kind](content)) throw new VaultReadError(item.id);
  return content as Content;
};

/** The vault, unlocked: the keys live only in this closure, until `lock`. */
const openVault = (
  place: VaultPlace,
  start: VaultRecord,
  account: UnlockedAccount,
  folderKey: Uint8Array,
): OpenVault => {
  const { store } = place;
  let record = start;
  let locked = false;
  let dayIds: Map<string, string> | undefined;
  let photoIds: Map<string, string> | undefined;
  // Writes go one after another, so two writes of a new date never make two items.
  let queue: Promise<unknown> = Promise.resolve();
  const serial = <Result>(task: () => Promise<Result>): Promise<Result> => {
    const run = queue.then(task, task);
    queue = run.catch(() => undefined);
    return run;
  };
  const guard =
    <Arguments extends unknown[], Result>(act: (...values: Arguments) => Promise<Result>) =>
    async (...values: Arguments): Promise<Result> => {
      if (locked) throw new VaultLockedError("These records are locked.");
      return act(...values);
    };
  const keys = () => ({ record, folderKey });
  const seal = async (id: string, kind: StoredItemKind, content: unknown) => {
    const version = await encryptItem({
      content,
      folderId: record.folderId,
      folderKey,
      generation: GENERATION,
      itemId: id,
      signer: accountSigner(account),
    });
    await store.writeItem({ id, kind, version });
  };
  const saveRecord = async (next: VaultRecord) => {
    await store.writeVault(next);
    record = next;
  };
  const readDays = async () => {
    const days = await Promise.all((await store.listItems("day")).map((item) => openItem<HealthDay>(item, keys())));
    const ids = new Map<string, string>();
    const items = await store.listItems("day");
    days.forEach((day, index) => ids.set(day.date, items[index]!.id));
    dayIds = ids;
    return days.sort((first, second) => first.date.localeCompare(second.date));
  };
  const photos = async () => {
    if (!photoIds) {
      const ids = new Map<string, string>();
      for (const item of await store.listItems("photo"))
        ids.set((await openItem<HealthPhoto>(item, keys())).recipe, item.id);
      photoIds = ids;
    }
    return photoIds;
  };
  const profileItem = async () => (await store.listItems("profile"))[0];
  return {
    readDays: guard(readDays),
    writeDay: guard((day: HealthDay) =>
      serial(async () => {
        if (!dayIds) await readDays();
        const id = dayIds!.get(day.date) ?? uuidVersion7();
        await seal(id, "day", day);
        dayIds!.set(day.date, id);
      }),
    ),
    readProfile: guard(async () => {
      const item = await profileItem();
      return item ? openItem<HealthProfile>(item, keys()) : undefined;
    }),
    writeProfile: guard((profile: HealthProfile) =>
      serial(async () => seal((await profileItem())?.id ?? uuidVersion7(), "profile", profile)),
    ),
    readPhoto: guard(async (recipe: string) => {
      const id = (await photos()).get(recipe);
      const item = id ? await store.readItem(id) : undefined;
      return item ? openItem<HealthPhoto>(item, keys()) : undefined;
    }),
    writePhoto: guard((photo: HealthPhoto) =>
      serial(async () => {
        const ids = await photos();
        const id = ids.get(photo.recipe) ?? uuidVersion7();
        await seal(id, "photo", photo);
        ids.set(photo.recipe, id);
      }),
    ),
    deletePhoto: guard((recipe: string) =>
      serial(async () => {
        const ids = await photos();
        const id = ids.get(recipe);
        if (!id) return;
        await store.deleteItem(id);
        ids.delete(recipe);
      }),
    ),
    exportData: guard(async (now: string) => {
      const items = await store.listItems();
      await saveRecord({ ...record, lastExportedAt: now });
      return {
        format: FORMAT,
        accountId: record.accountId,
        folderId: record.folderId,
        account: record.account,
        wrappedAccountKey: record.wrappedAccountKey,
        wrappedFolderKey: record.wrappedFolderKey,
        signingPublicKey: record.account.signingPublicKey,
        exportedAt: now,
        items,
      } satisfies HealthExport;
    }),
    lastExportedAt: guard(async () => record.lastExportedAt),
    keepDeviceUnlocked: guard(async () => {
      const deviceKey = await createDeviceKey();
      const accessId = uuidVersion7();
      const { share, wrappedKey } = await wrapAccountKeyForDevice({
        accountKey: account.accountKey,
        deviceKey,
        accountId: record.accountId,
        accessId,
      });
      await writeDeviceRecord(
        { accountId: record.accountId, accessId, deviceKey, wrappedKey },
        { indexedDB: place.indexedDB },
      );
      await saveRecord({ ...record, device: { accessId, share } });
    }),
    forgetDevice: guard(async () => {
      await deleteDeviceRecord(record.accountId, { indexedDB: place.indexedDB });
      const rest = { ...record };
      delete rest.device;
      await saveRecord(rest);
    }),
    deviceUnlocked: guard(async () => record.device !== undefined),
    replaceRecoveryPhrase: guard(async (phrase: string) => {
      if (!checkRecoveryPhrase(phrase)) throw new Error(NOT_A_PHRASE);
      const wrappedAccountKey = await wrapAccountKeyWithRecoveryPhrase({
        accountKey: account.accountKey,
        phrase: normalizeRecoveryPhrase(phrase),
        accountId: record.accountId,
      });
      await saveRecord({ ...record, wrappedAccountKey });
    }),
    lock: () => {
      if (locked) return;
      locked = true;
      account.accountKey.fill(0);
      account.keypairs.encryption.privateKey.fill(0);
      account.keypairs.signing.privateKey.fill(0);
      folderKey.fill(0);
      dayIds = undefined;
      photoIds = undefined;
    },
  };
};

/**
 * Sets the records up: a new account key (with its X25519 and Ed25519 keypairs), wrapped by the recovery phrase, and
 * the one local folder's key wrapped to the account. Refuses when records are already set up.
 *
 * @example
 * const phrase = createRecoveryPhrase(); // shown once, confirmed by the owner
 * const vault = await setUpVault({ store, phrase });
 */
export async function setUpVault({ phrase, ...place }: VaultPlace & { phrase: string }): Promise<OpenVault> {
  if (!checkRecoveryPhrase(phrase)) throw new Error(NOT_A_PHRASE);
  if (await place.store.readVault()) throw new Error("These records are already set up.");
  const accountId = uuidVersion7();
  const folderId = uuidVersion7();
  const { account, record: accountRecord } = await createAccount({ accountId });
  const folderKey = createFolderKey();
  const wrappedFolderKey = await wrapFolderKey({
    folderKey,
    folderId,
    generation: GENERATION,
    member: folderMember(account),
    signer: accountSigner(account),
  });
  const wrappedAccountKey = await wrapAccountKeyWithRecoveryPhrase({
    accountKey: account.accountKey,
    phrase: normalizeRecoveryPhrase(phrase),
    accountId,
  });
  const record: VaultRecord = {
    format: FORMAT,
    accountId,
    folderId,
    account: accountRecord,
    wrappedAccountKey,
    wrappedFolderKey,
  };
  await place.store.writeVault(record);
  return openVault(place, record, account, folderKey);
}

/**
 * Opens the records with the recovery phrase (any case and spacing). The wrong phrase throws `VaultLockedError`.
 *
 * @example
 * const vault = await unlockVault({ store, phrase: typed });
 */
export async function unlockVault({ phrase, ...place }: VaultPlace & { phrase: string }): Promise<OpenVault> {
  const record = await place.store.readVault();
  if (!record) throw new VaultLockedError("These records aren't set up yet.");
  const accountKey = await unwrapWithPhrase(record, phrase);
  try {
    const { account, folderKey } = await openKeys(record, accountKey);
    return openVault(place, record, account, folderKey);
  } catch {
    throw new VaultLockedError();
  }
}

/**
 * Opens the records with this device's key, when the owner chose "Keep This Device Unlocked"; undefined otherwise (or
 * when the device's unlock no longer opens them), so the page asks for the phrase.
 *
 * @example
 * const vault = (await unlockVaultOnDevice({ store })) ?? showLocked();
 */
export async function unlockVaultOnDevice(place: VaultPlace): Promise<OpenVault | undefined> {
  const record = await place.store.readVault();
  if (!record?.device) return undefined;
  const device = await readDeviceRecord(record.accountId, { indexedDB: place.indexedDB });
  if (!device || device.accessId !== record.device.accessId) return undefined;
  try {
    const accountKey = await unwrapAccountKeyOnDevice({
      wrappedKey: device.wrappedKey,
      share: record.device.share,
      deviceKey: device.deviceKey,
      accountId: record.accountId,
      accessId: device.accessId,
    });
    const { account, folderKey } = await openKeys(record, accountKey);
    return openVault(place, record, account, folderKey);
  } catch {
    return undefined;
  }
}

/**
 * Puts an export back: checks its shape, opens it with the recovery phrase (`VaultLockedError` when it doesn't), opens
 * every record in it (`VaultImportError` when one was changed), and only then replaces everything in the store. This
 * device's unlock is forgotten: choose it again after importing.
 *
 * @example
 * const vault = await importVault({ store, file: JSON.parse(text), phrase });
 */
export async function importVault({
  file,
  phrase,
  ...place
}: VaultPlace & { file: HealthExport; phrase: string }): Promise<OpenVault> {
  if (!checkHealthExport(file)) throw new VaultImportError("This file isn't an export of these records.");
  const record: VaultRecord = {
    format: FORMAT,
    accountId: file.accountId,
    folderId: file.folderId,
    account: file.account,
    wrappedAccountKey: file.wrappedAccountKey,
    wrappedFolderKey: file.wrappedFolderKey,
    lastExportedAt: file.exportedAt,
  };
  const accountKey = await unwrapWithPhrase(record, phrase);
  let opened: Awaited<ReturnType<typeof openKeys>>;
  try {
    opened = await openKeys(record, accountKey);
    for (const item of file.items) await openItem(item, { record, folderKey: opened.folderKey });
  } catch {
    throw new VaultImportError("This export was changed or damaged: nothing was replaced.");
  }
  const previous = await place.store.readVault();
  if (previous) await deleteDeviceRecord(previous.accountId, { indexedDB: place.indexedDB });
  await place.store.clear();
  await place.store.writeVault(record);
  for (const item of file.items) await place.store.writeItem(item);
  return openVault(place, record, opened.account, opened.folderKey);
}
