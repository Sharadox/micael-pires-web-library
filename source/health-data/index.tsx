"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useToast } from "@sharadox/interface-web-library/toast";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import type { HealthDay, HealthPhoto, HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type {
  HealthDataProviderProperties,
  HealthDataStatus,
  HealthDataValue,
  HealthVaultApi,
} from "@sharadox/micael-pires-web-library/health-data/type";
import type { OpenVault } from "@sharadox/micael-pires-web-library/health-vault/type";
import { checkHealthExport } from "@sharadox/micael-pires-web-library/health-vault";
import { browserVaultApi } from "@sharadox/micael-pires-web-library/health-vault-browser";
import { HEALTH_WORDS } from "@sharadox/micael-pires-web-library/health-words";
import { downloadFile } from "@sharadox/micael-pires-web-library/file-download";
import { fillWords } from "@sharadox/micael-pires-web-library/word-fill";
import { localDate } from "@sharadox/micael-pires-web-library/local-date";
import { SetUpDialog, UnlockDialog } from "@sharadox/micael-pires-web-library/vault-dialog";

const HealthDataContext = createContext<HealthDataValue | null>(null);
const NO_DAYS: ReadonlyMap<string, HealthDay> = new Map();
const words = HEALTH_WORDS;

/** Calls back whenever the page is shown or hidden again. */
const subscribeToVisibility = (change: () => void) => {
  document.addEventListener("visibilitychange", change);
  return () => document.removeEventListener("visibilitychange", change);
};

/**
 * Holds the owner's records for every screen: finds the encrypted vault in this browser, opens it with this device or
 * the recovery phrase (its dialogs live here, so any screen can ask for them), and changes days at once while saving
 * them encrypted, undoing a change that couldn't be saved. Put it in the application's layout, inside the frame (it
 * needs its notifications), so the records stay open while the areas change.
 *
 * @example
 * <HealthDataProvider locale="en"><TodayPage locale="en" plan={plan} /></HealthDataProvider>
 */
export function HealthDataProvider({ locale, api: given, today: fixedToday, children }: HealthDataProviderProperties) {
  const { notify } = useToast();
  const [api] = useState<HealthVaultApi>(() => given ?? browserVaultApi());
  const vault = useRef<OpenVault | null>(null);
  const saved = useRef(new Map<string, HealthDay>());
  const chain = useRef<Promise<unknown>>(Promise.resolve());
  const [status, setStatus] = useState<HealthDataStatus>("loading");
  const [days, setShownDays] = useState<ReadonlyMap<string, HealthDay>>(NO_DAYS);
  // The days as shown, kept beside the state so a change always starts from the latest one.
  const shown = useRef<ReadonlyMap<string, HealthDay>>(NO_DAYS);
  const setDays = useCallback((next: ReadonlyMap<string, HealthDay>) => {
    shown.current = next;
    setShownDays(next);
  }, []);
  const [profile, setProfile] = useState<HealthProfile | undefined>();
  const [lastExportedAt, setLastExportedAt] = useState<string | undefined>();
  const [deviceUnlocked, setDeviceUnlocked] = useState(false);
  const [pending, setPending] = useState<ReadonlySet<string>>(new Set());
  // The device's date: read again when the page comes back into view (after midnight); "" on the server.
  const clockToday = useSyncExternalStore(
    subscribeToVisibility,
    () => localDate(),
    () => "",
  );
  const today = fixedToday ?? clockToday;
  const [dialog, setDialog] = useState<"set-up" | "unlock" | null>(null);

  const open = useCallback(
    async (opened: OpenVault) => {
      vault.current = opened;
      try {
        const list = await opened.readDays();
        saved.current = new Map(list.map((day) => [day.date, day]));
        setDays(new Map(saved.current));
        setProfile(await opened.readProfile());
      } catch {
        notify(words.vault.failed[locale], "error");
      }
      setLastExportedAt(await opened.lastExportedAt());
      setDeviceUnlocked(await opened.deviceUnlocked());
      setStatus("unlocked");
    },
    [locale, notify, setDays],
  );

  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      if (!api.available()) return setStatus("unavailable");
      const summary = await api.summary();
      if (cancelled) return;
      if (summary.state === "empty") return setStatus("empty");
      setLastExportedAt(summary.lastExportedAt);
      const opened = summary.deviceUnlocked ? await api.unlockOnDevice() : undefined;
      if (cancelled) return opened?.lock();
      if (opened) return open(opened);
      setStatus("locked");
    };
    start().catch(() => !cancelled && setStatus("unavailable"));
    return () => {
      cancelled = true;
    };
  }, [api, open]);

  const marked = (key: string, on: boolean) =>
    setPending((current) => {
      const next = new Set(current);
      if (on) next.add(key);
      else next.delete(key);
      return next;
    });

  const run = useCallback(
    // `done` null: the caller says what happened itself, success or failure.
    async (act: (opened: OpenVault) => Promise<unknown>, done: string | null) => {
      const opened = vault.current;
      if (!opened) return false;
      try {
        await act(opened);
        if (done !== null) notify(done, "success");
        return true;
      } catch {
        if (done !== null) notify(words.vault.failed[locale], "error");
        return false;
      }
    },
    [locale, notify],
  );

  const value = useMemo<HealthDataValue>(() => {
    const changeDay: HealthDataValue["changeDay"] = async (date, key, change, done) => {
      const opened = vault.current;
      if (!opened) return false;
      const next = change(shown.current.get(date) ?? emptyHealthDay(date));
      setDays(new Map(shown.current).set(date, next));
      marked(key, true);
      const write = chain.current.then(() => opened.writeDay(next));
      chain.current = write.catch(() => {});
      try {
        await write;
        saved.current.set(date, next);
        if (done) notify(done, "success");
        return true;
      } catch {
        const back = new Map(shown.current);
        const last = saved.current.get(date);
        if (last) back.set(date, last);
        else back.delete(date);
        setDays(back);
        notify(words.save.failed[locale], "error");
        return false;
      } finally {
        marked(key, false);
      }
    };
    return {
      status,
      days,
      profile,
      lastExportedAt,
      deviceUnlocked,
      pending,
      today,
      requestSetUp: () => setDialog("set-up"),
      requestUnlock: () => setDialog("unlock"),
      setUp: async (phrase, keepDevice) => {
        try {
          const opened = await api.setUp(phrase);
          if (keepDevice) await opened.keepDeviceUnlocked();
          await open(opened);
          notify(words.vault.setUpDone[locale], "success");
          return true;
        } catch {
          notify(words.vault.failed[locale], "error");
          return false;
        }
      },
      unlock: async (phrase, keepDevice) => {
        let opened: OpenVault;
        try {
          opened = await api.unlock(phrase);
        } catch {
          return "wrong";
        }
        try {
          if (keepDevice) await opened.keepDeviceUnlocked();
          await open(opened);
          notify(words.vault.unlocked[locale], "success");
          return "done";
        } catch {
          notify(words.vault.failed[locale], "error");
          return "failed";
        }
      },
      lock: () => {
        vault.current?.lock();
        vault.current = null;
        saved.current = new Map();
        setDays(NO_DAYS);
        setProfile(undefined);
        setStatus("locked");
        notify(words.vault.locked[locale], "info");
      },
      changeDay,
      saveProfile: (next, { quiet = false } = {}) =>
        run(
          async (opened) => {
            await opened.writeProfile(next);
            setProfile(next);
          },
          quiet ? null : words.data.profileSaved[locale],
        ),
      exportData: () =>
        run(async (opened) => {
          const now = new Date().toISOString();
          const file = await opened.exportData(now);
          downloadFile(
            fillWords(words.data.exportFileName[locale], { date: now.slice(0, 10) }),
            JSON.stringify(file),
            "application/json",
          );
          setLastExportedAt(now);
        }, words.data.exported[locale]),
      importData: async (file, phrase) => {
        if (!checkHealthExport(file)) {
          notify(words.data.importRefused[locale], "error");
          return false;
        }
        try {
          const opened = await api.importFile(file, phrase);
          vault.current?.lock();
          await open(opened);
          notify(words.data.importDone[locale], "success");
          return true;
        } catch {
          notify(words.data.importRefused[locale], "error");
          return false;
        }
      },
      setDeviceUnlocked: (on) =>
        run(async (opened) => {
          if (on) await opened.keepDeviceUnlocked();
          else await opened.forgetDevice();
          setDeviceUnlocked(on);
        }, words.data.deviceSaved[locale]),
      replacePhrase: (phrase) =>
        run((opened) => opened.replaceRecoveryPhrase(phrase), words.data.newPhraseDone[locale]),
      readPhoto: async (recipe) => vault.current?.readPhoto(recipe),
      writePhoto: (photo: HealthPhoto) => run((opened) => opened.writePhoto(photo), words.nutrition.photoAdded[locale]),
      deletePhoto: (recipe) => run((opened) => opened.deletePhoto(recipe), words.nutrition.photoDeleted[locale]),
    };
  }, [api, days, deviceUnlocked, lastExportedAt, locale, notify, open, pending, profile, run, setDays, status, today]);

  return (
    <HealthDataContext.Provider value={value}>
      {children}
      <SetUpDialog locale={locale} open={dialog === "set-up"} onClose={() => setDialog(null)} onSetUp={value.setUp} />
      <UnlockDialog
        locale={locale}
        open={dialog === "unlock"}
        onClose={() => setDialog(null)}
        onUnlock={value.unlock}
      />
    </HealthDataContext.Provider>
  );
}

/**
 * The owner's records and what can be done with them, from the nearest `HealthDataProvider`.
 *
 * @example
 * const { status, days, changeDay } = useHealthData();
 */
export function useHealthData(): HealthDataValue {
  const value = useContext(HealthDataContext);
  if (!value) throw new Error("useHealthData needs a HealthDataProvider around it.");
  return value;
}
