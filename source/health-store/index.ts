import type {
  HealthStore,
  IndexedDatabaseHealthStoreOptions,
  StoredItem,
  StoredItemKind,
  VaultRecord,
} from "@sharadox/micael-pires-web-library/health-store/type";

const VAULT = "vault";
const ITEM = "item";
const KIND = "kind";

/** A request's result, or its error. */
const answer = <Result>(request: IDBRequest): Promise<Result> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result as Result);
    request.onerror = () => reject(request.error);
  });

/**
 * The owner's encrypted records in the browser's IndexedDB: the vault record (keys, every secret one wrapped) and the
 * items (ciphertext, ready to upload unchanged). Nothing readable but ids, kinds and sizes is ever written here.
 *
 * @example
 * const store = createIndexedDatabaseHealthStore();
 * await store.writeItem({ id, kind: "day", version });
 */
export function createIndexedDatabaseHealthStore(options: IndexedDatabaseHealthStoreOptions = {}): HealthStore {
  const open = (): Promise<IDBDatabase> =>
    new Promise((resolve, reject) => {
      const factory = options.indexedDB ?? globalThis.indexedDB;
      if (!factory) {
        reject(new Error("no IndexedDB here"));
        return;
      }
      const request = factory.open(options.name ?? "micael-pires-health", 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore(VAULT);
        request.result.createObjectStore(ITEM, { keyPath: "id" }).createIndex(KIND, KIND);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  const run = async <Result>(
    names: string[],
    mode: IDBTransactionMode,
    act: (transaction: IDBTransaction) => IDBRequest,
  ): Promise<Result> => {
    const database = await open();
    try {
      return await answer<Result>(act(database.transaction(names, mode)));
    } finally {
      database.close();
    }
  };
  return {
    readVault: () => run<VaultRecord | undefined>([VAULT], "readonly", (t) => t.objectStore(VAULT).get(VAULT)),
    writeVault: async (record) => {
      await run([VAULT], "readwrite", (t) => t.objectStore(VAULT).put(record, VAULT));
    },
    listItems: (kind?: StoredItemKind) =>
      run<StoredItem[]>([ITEM], "readonly", (t) =>
        kind ? t.objectStore(ITEM).index(KIND).getAll(kind) : t.objectStore(ITEM).getAll(),
      ),
    readItem: (id) => run<StoredItem | undefined>([ITEM], "readonly", (t) => t.objectStore(ITEM).get(id)),
    writeItem: async (item) => {
      await run([ITEM], "readwrite", (t) => t.objectStore(ITEM).put(item));
    },
    deleteItem: async (id) => {
      await run([ITEM], "readwrite", (t) => t.objectStore(ITEM).delete(id));
    },
    clear: async () => {
      await run([VAULT, ITEM], "readwrite", (t) => {
        t.objectStore(VAULT).clear();
        return t.objectStore(ITEM).clear();
      });
    },
  };
}

/**
 * The same store in memory, for tests and for trying another storage: it gives copies, like IndexedDB.
 *
 * @example
 * const store = createMemoryHealthStore();
 * await store.writeVault(record);
 */
export function createMemoryHealthStore(): HealthStore {
  let vault: VaultRecord | undefined;
  const items = new Map<string, StoredItem>();
  const copy = <Value>(value: Value): Value => structuredClone(value);
  return {
    readVault: async () => (vault ? copy(vault) : undefined),
    writeVault: async (record) => {
      vault = copy(record);
    },
    listItems: async (kind) => [...items.values()].filter((item) => !kind || item.kind === kind).map(copy),
    readItem: async (id) => {
      const item = items.get(id);
      return item ? copy(item) : undefined;
    },
    writeItem: async (item) => {
      items.set(item.id, copy(item));
    },
    deleteItem: async (id) => {
      items.delete(id);
    },
    clear: async () => {
      vault = undefined;
      items.clear();
    },
  };
}
