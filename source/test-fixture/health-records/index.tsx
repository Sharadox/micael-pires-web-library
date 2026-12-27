import { render, screen, waitFor } from "@testing-library/react";
import { IDBFactory } from "fake-indexeddb";
import type { ReactNode } from "react";
import { expect } from "vitest";
import { ToastProvider } from "@sharadox/interface-web-library/toast";
import { createRecoveryPhrase } from "@sharadox/end-to-end-encryption-web-library/recovery-phrase";
import { HealthDataProvider, useHealthData } from "@sharadox/micael-pires-web-library/health-data";
import type { HealthVaultApi } from "@sharadox/micael-pires-web-library/health-data/type";
import type { HealthDay, HealthProfile } from "@sharadox/micael-pires-web-library/health-day/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import { createMemoryHealthStore } from "@sharadox/micael-pires-web-library/health-store";
import { browserVaultApi } from "@sharadox/micael-pires-web-library/health-vault-browser";

/** What the records start with, and whether saving a day fails (checked at each save). */
export type RecordsOptions = {
  locale?: HealthLocale;
  today?: string;
  profile?: HealthProfile;
  days?: readonly HealthDay[];
  failSaving?: () => boolean;
  /** "locked" leaves the records locked; "empty" never sets them up. */
  state?: "unlocked" | "locked" | "empty";
};

/**
 * Renders a node inside the real records provider, over an in-memory store with real encryption, already unlocked
 * on this (fake) device with the given profile and days.
 */
export async function renderWithRecords(node: ReactNode, options: RecordsOptions = {}) {
  const { locale = "en", today = "2026-12-28", profile, days = [], failSaving, state = "unlocked" } = options;
  const api = browserVaultApi({ store: createMemoryHealthStore(), indexedDB: new IDBFactory() });
  const phrase = createRecoveryPhrase();
  if (state !== "empty") {
    const vault = await api.setUp(phrase);
    if (profile) await vault.writeProfile(profile);
    for (const day of days) await vault.writeDay(day);
    if (state === "unlocked") await vault.keepDeviceUnlocked();
    vault.lock();
  }
  const wrapped: HealthVaultApi = {
    ...api,
    unlockOnDevice: async () => {
      const vault = (await api.unlockOnDevice())!;
      const writeDay = vault.writeDay.bind(vault);
      vault.writeDay = (day) => (failSaving?.() ? Promise.reject(new Error("full")) : writeDay(day));
      const writeProfile = vault.writeProfile.bind(vault);
      vault.writeProfile = (next) => (failSaving?.() ? Promise.reject(new Error("full")) : writeProfile(next));
      const writePhoto = vault.writePhoto.bind(vault);
      vault.writePhoto = (photo) => (failSaving?.() ? Promise.reject(new Error("full")) : writePhoto(photo));
      const deletePhoto = vault.deletePhoto.bind(vault);
      vault.deletePhoto = (recipe) => (failSaving?.() ? Promise.reject(new Error("full")) : deletePhoto(recipe));
      return vault;
    },
  };
  const view = render(
    <ToastProvider label="Notifications" dismissLabel="Close">
      <HealthDataProvider locale={locale} api={wrapped} today={today}>
        <Status />
        {node}
      </HealthDataProvider>
    </ToastProvider>,
  );
  const expected = state === "unlocked" ? "unlocked" : state === "locked" ? "locked" : "empty";
  await waitFor(() => expect(screen.getByTestId("records-status").dataset.status).toBe(expected));
  return { ...view, phrase };
}

/** Marks the records' status on the page, for tests to wait on. */
function Status() {
  return <i data-testid="records-status" data-status={useHealthData().status} hidden />;
}
