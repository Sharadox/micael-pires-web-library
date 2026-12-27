import type { HealthVaultApi } from "@sharadox/micael-pires-web-library/health-data/type";
import type { HealthStore } from "@sharadox/micael-pires-web-library/health-store/type";
import { createIndexedDatabaseHealthStore } from "@sharadox/micael-pires-web-library/health-store";
import {
  importVault,
  readVaultSummary,
  setUpVault,
  unlockVault,
  unlockVaultOnDevice,
} from "@sharadox/micael-pires-web-library/health-vault";

/**
 * The records' vault in this browser: encrypted items in IndexedDB (`health-store`), the keys opened by the recovery
 * phrase or this device (`health-vault`). Nothing leaves the device.
 *
 * @example
 * const api = browserVaultApi();
 * if (api.available()) await api.summary(); // { state: "empty" } on the first visit
 */
export function browserVaultApi({
  store,
  indexedDB,
}: { store?: HealthStore; indexedDB?: IDBFactory } = {}): HealthVaultApi {
  let kept = store;
  const place = () => {
    kept ??= createIndexedDatabaseHealthStore({ indexedDB });
    return { store: kept, indexedDB };
  };
  return {
    available: () => Boolean((indexedDB ?? globalThis.indexedDB) && globalThis.crypto?.subtle),
    summary: () => readVaultSummary(place()),
    setUp: (phrase) => setUpVault({ ...place(), phrase }),
    unlock: (phrase) => unlockVault({ ...place(), phrase }),
    unlockOnDevice: () => unlockVaultOnDevice(place()),
    importFile: (file, phrase) => importVault({ ...place(), file, phrase }),
  };
}
