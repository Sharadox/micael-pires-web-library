import { useLayoutEffect } from "react";
import { act, cleanup, render, screen, waitFor, within } from "@testing-library/react";
import { IDBFactory } from "fake-indexeddb";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { ToastProvider } from "@sharadox/interface-web-library/toast";
import { createRecoveryPhrase } from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { HealthDataProvider, useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import type { HealthDataValue, HealthVaultApi } from "@sharadox/micael-pires-web-library/health-data/type";
import { createMemoryHealthStore } from "@sharadox/micael-pires-web-library/health-store";
import { browserVaultApi } from "@sharadox/micael-pires-web-library/health-vault-browser";
import { PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

let data: HealthDataValue;
function Probe() {
  const value = useHealthData();
  // Kept for the test to call, once React has committed this render.
  useLayoutEffect(() => {
    data = value;
  });
  const day = value.days.get("2026-12-28");
  return (
    <p data-testid="probe">
      {value.status} {value.today} {String(day?.nutrition.habits.water ?? "-")} {[...value.pending].join(",")}
    </p>
  );
}
const probe = () => screen.getByTestId("probe").textContent!;
const mount = (api: HealthVaultApi, today?: string) =>
  render(
    <ToastProvider label="Notifications" dismissLabel="Close">
      <HealthDataProvider locale="en" api={api} today={today}>
        <Probe />
      </HealthDataProvider>
    </ToastProvider>,
  );
const freshApi = () => browserVaultApi({ store: createMemoryHealthStore(), indexedDB: new IDBFactory() });
const water = (on: boolean) => (day: Parameters<Parameters<HealthDataValue["changeDay"]>[2]>[0]) => ({
  ...day,
  nutrition: { ...day.nutrition, habits: { ...day.nutrition.habits, water: on } },
});

beforeEach(() => installBrowserEnvironment());
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("unavailable without private storage, and when finding the records fails", async () => {
  mount({ ...freshApi(), available: () => false });
  await waitFor(() => expect(probe()).toMatch(/^unavailable/));
  cleanup();
  mount({ ...freshApi(), summary: () => Promise.reject(new Error("broken")) });
  await waitFor(() => expect(probe()).toMatch(/^unavailable/));
});

test("on the server nothing is known yet: still opening, no date", () => {
  const html = renderToString(
    <ToastProvider label="Notifications" dismissLabel="Close">
      <HealthDataProvider locale="en" api={freshApi()}>
        <Probe />
      </HealthDataProvider>
    </ToastProvider>,
  );
  expect(html.replace(/<!-- -->/g, "")).toContain("loading  -");
});

test("today is the device's date unless given", async () => {
  mount(freshApi());
  await waitFor(() => expect(probe()).toMatch(/^empty \d{4}-\d{2}-\d{2}/));
});

test("set up, change a day at once, lock, unlock with the phrase: the same day comes back", async () => {
  const api = freshApi();
  mount(api, "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  const phrase = createRecoveryPhrase();
  await act(async () => expect(await data.setUp(phrase, false)).toBe(true));
  expect(probe()).toMatch(/^unlocked/);
  let saving!: Promise<boolean>;
  act(() => {
    saving = data.changeDay("2026-12-28", "2026-12-28:water", water(true), "Done.");
  });
  expect(probe()).toContain("true 2026-12-28:water");
  await act(async () => expect(await saving).toBe(true));
  expect(probe()).toBe("unlocked 2026-12-28 true ");
  expect(screen.getByText("Done.")).toBeTruthy();
  act(() => data.lock());
  expect(probe()).toBe("locked 2026-12-28 - ");
  expect(await data.changeDay("2026-12-28", "k", water(false))).toBe(false);
  expect(await data.saveProfile(PROFILE)).toBe(false);
  expect(await data.readPhoto("porridge")).toBeUndefined();
  await act(async () => expect(await data.unlock(createRecoveryPhrase(), false)).toBe("wrong"));
  await act(async () => expect(await data.unlock(phrase, true)).toBe("done"));
  expect(probe()).toBe("unlocked 2026-12-28 true ");
  expect(data.deviceUnlocked).toBe(true);
  cleanup();
  mount(api, "2026-12-28");
  await waitFor(() => expect(probe()).toBe("unlocked 2026-12-28 true "));
});

test("a change that can't be saved goes back, with a notification; the next one still saves", async () => {
  const api = freshApi();
  let fail = false;
  const failing: HealthVaultApi = {
    ...api,
    setUp: async (phrase) => {
      const vault = await api.setUp(phrase);
      const writeDay = vault.writeDay.bind(vault);
      vault.writeDay = (day) => (fail ? Promise.reject(new Error("full")) : writeDay(day));
      return vault;
    },
  };
  mount(failing, "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  await act(async () => void (await data.setUp(createRecoveryPhrase(), false)));
  fail = true;
  await act(async () => expect(await data.changeDay("2026-12-28", "a", water(true))).toBe(false));
  expect(probe()).toBe("unlocked 2026-12-28 - ");
  expect(screen.getByText(/couldn't be saved, so it was undone/)).toBeTruthy();
  fail = false;
  await act(async () => expect(await data.changeDay("2026-12-28", "b", water(true))).toBe(true));
  fail = true;
  await act(async () => expect(await data.changeDay("2026-12-28", "c", water(false))).toBe(false));
  expect(probe()).toBe("unlocked 2026-12-28 true ");
});

test("profile, device, phrase, photos, export and import", async () => {
  const created = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:x");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  const api = freshApi();
  mount(api, "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  const phrase = createRecoveryPhrase();
  await act(async () => void (await data.setUp(phrase, true)));
  await act(async () => expect(await data.saveProfile(PROFILE, { quiet: true })).toBe(true));
  expect(screen.queryByText("Profile saved.")).toBeNull();
  await act(async () => expect(await data.saveProfile(PROFILE)).toBe(true));
  expect(screen.getByText("Profile saved.")).toBeTruthy();
  expect(data.profile).toEqual(PROFILE);
  await act(async () => expect(await data.setDeviceUnlocked(false)).toBe(true));
  expect(data.deviceUnlocked).toBe(false);
  await act(async () => expect(await data.setDeviceUnlocked(true)).toBe(true));
  const photo = {
    version: 1,
    recipe: "porridge",
    type: "image/png",
    data: "AAAA",
    createdAt: "2026-12-28T05:00:00.000Z",
  } as const;
  await act(async () => expect(await data.writePhoto(photo)).toBe(true));
  expect(await data.readPhoto("porridge")).toEqual(photo);
  await act(async () => expect(await data.deletePhoto("porridge")).toBe(true));
  await act(async () => expect(await data.replacePhrase("not words")).toBe(false));
  await act(async () => expect(await data.exportData()).toBe(true));
  expect(data.lastExportedAt).toMatch(/^\d{4}-/);
  const file = JSON.parse(await (created.mock.calls[0]![0] as Blob).text());
  const newPhrase = createRecoveryPhrase();
  await act(async () => expect(await data.replacePhrase(newPhrase)).toBe(true));
  cleanup();
  mount(freshApi(), "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  await act(async () => expect(await data.importData({ format: "other" }, phrase)).toBe(false));
  await act(async () => expect(await data.importData(file, newPhrase)).toBe(false));
  await act(async () => expect(await data.importData(file, phrase)).toBe(true));
  expect(data.profile).toEqual(PROFILE);
  expect(screen.getByText("Records imported.")).toBeTruthy();
});

test("a record that can't be read shows a notification; setting up and keeping a device can fail", async () => {
  const broken = (): HealthVaultApi => {
    const api = freshApi();
    return {
      ...api,
      setUp: async (phrase) => {
        const vault = await api.setUp(phrase);
        vault.readDays = () => Promise.reject(new Error("tampered"));
        vault.keepDeviceUnlocked = () => Promise.reject(new Error("no"));
        vault.writeProfile = () => Promise.reject(new Error("no"));
        return vault;
      },
    };
  };
  mount(broken(), "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  const phrase = createRecoveryPhrase();
  await act(async () => expect(await data.setUp(phrase, true)).toBe(false));
  cleanup();
  mount(broken(), "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  await act(async () => expect(await data.setUp(phrase, false)).toBe(true));
  expect(screen.getByText("That didn't work. Please try again.")).toBeTruthy();
  expect(probe()).toMatch(/^unlocked/);
  await act(async () => expect(await data.saveProfile(PROFILE, { quiet: true })).toBe(false));
  expect(screen.getAllByText("That didn't work. Please try again.")).toHaveLength(1);
  cleanup();
  const opened = freshApi();
  const phraseTwo = createRecoveryPhrase();
  const vault = await opened.setUp(phraseTwo);
  vault.lock();
  const refusing: HealthVaultApi = {
    ...opened,
    unlock: async (given) => {
      const open = await opened.unlock(given);
      open.keepDeviceUnlocked = () => Promise.reject(new Error("no"));
      return open;
    },
  };
  mount(refusing, "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^locked/));
  await act(async () => expect(await data.unlock(phraseTwo, true)).toBe("failed"));
});

test("the dialogs open on request, and the hook needs its provider", async () => {
  mount(freshApi(), "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^empty/));
  act(() => data.requestSetUp());
  expect(screen.getByRole("heading", { name: "Your Recovery Phrase" })).toBeTruthy();
  const cancel = (title: string) =>
    within(screen.getByRole("heading", { name: title }).closest("dialog")!).getByRole("button", { name: "Cancel" });
  act(() => cancel("Your Recovery Phrase").click());
  act(() => data.requestUnlock());
  expect(screen.getByRole("heading", { name: "Unlock Your Records" })).toBeTruthy();
  act(() => cancel("Unlock Your Records").click());
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(() => render(<Probe />)).toThrow("useHealthData needs a HealthDataProvider around it.");
});

test("a page closed before the device opened the records locks them again", async () => {
  const api = freshApi();
  const vault = await api.setUp(createRecoveryPhrase());
  await vault.keepDeviceUnlocked();
  vault.lock();
  const lock = vi.fn();
  let reached!: () => void;
  const asked = new Promise<void>((resolve) => (reached = resolve));
  let release!: () => void;
  const held = new Promise<void>((resolve) => (release = resolve));
  const slow: HealthVaultApi = {
    ...api,
    unlockOnDevice: async () => {
      reached();
      await held;
      return { ...(await api.unlockOnDevice())!, lock };
    },
  };
  const view = mount(slow, "2026-12-28");
  await asked;
  view.unmount();
  release();
  await waitFor(() => expect(lock).toHaveBeenCalled());
});

test("the browser's vault by default; a page closed while looking stops; changes without words and unlocks without the device", async () => {
  render(
    <ToastProvider label="Notifications" dismissLabel="Close">
      <HealthDataProvider locale="pt" today="2026-12-28">
        <Probe />
      </HealthDataProvider>
    </ToastProvider>,
  );
  await waitFor(() => expect(probe()).not.toMatch(/^loading/));
  cleanup();
  mount(freshApi(), "2026-12-28").unmount();
  const api = freshApi();
  const phrase = createRecoveryPhrase();
  (await api.setUp(phrase)).lock();
  mount(api, "2026-12-28");
  await waitFor(() => expect(probe()).toMatch(/^locked/));
  await act(async () => expect(await data.unlock(phrase, false)).toBe("done"));
  expect(data.deviceUnlocked).toBe(false);
  await act(async () => expect(await data.changeDay("2026-12-28", "w", water(true))).toBe(true));
  expect(probe()).toBe("unlocked 2026-12-28 true ");
});
