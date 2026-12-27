import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { IDBFactory } from "fake-indexeddb";
import { renderToString } from "react-dom/server";
import { ToastProvider } from "@sharadox/interface-web-library/toast";
import { HealthDataProvider } from "@sharadox/micael-pires-web-library/health-data";
import { createMemoryHealthStore } from "@sharadox/micael-pires-web-library/health-store";
import { browserVaultApi } from "@sharadox/micael-pires-web-library/health-vault-browser";
import { TodayPage } from "@sharadox/micael-pires-web-library/today-page";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const today = (locale: "en" | "pt" = "en") => <TodayPage locale={locale} plan={PLAN} />;

test("a push day: the date, week and phase, the session checklist, meals, habits and nutrients, each marked encrypted", async () => {
  await renderWithRecords(today(), { profile: PROFILE, today: "2026-12-28" });
  expect(screen.getByText("Monday, December 28, 2026 · Week 1 · Base")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Push A" })).toBeTruthy();
  expect(screen.queryByRole("region", { name: "Run Entry" })).toBeNull();
  expect(screen.getByRole("heading", { name: "06:30 · Breakfast" })).toBeTruthy();
  expect(screen.getByRole("checkbox", { name: "Water" })).toBeTruthy();
  expect(
    within(screen.getByRole("list", { name: "Today's Nutrients" })).getAllByText("Protein").length,
  ).toBeGreaterThan(0);
  expect(screen.getAllByText("End-to-End Encrypted").length).toBeGreaterThanOrEqual(4);
  const sections = within(screen.getByRole("navigation", { name: "On This Page" })).getAllByRole("link");
  expect(sections.map((link) => link.textContent)).toEqual(["Training", "Meals", "Habits", "Today's Nutrients"]);
});

test("a run day has the run entry; a rest day says so", async () => {
  await renderWithRecords(today(), { profile: PROFILE, today: "2026-12-29" });
  expect(screen.getByRole("heading", { name: "Run A" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "Add Run" })).toBeTruthy();
  cleanup();
  await renderWithRecords(today("pt"), { profile: PROFILE, today: "2027-01-03", locale: "pt" });
  expect(screen.getByRole("heading", { name: "Dia de Descanso" })).toBeTruthy();
});

test("before the program starts, the day says when it does", async () => {
  await renderWithRecords(today(), { profile: PROFILE, today: "2026-12-20" });
  expect(screen.getByText("The program starts on Monday, December 28, 2026.")).toBeTruthy();
});

test("no profile yet: asks for the numbers first; under 19: no targets", async () => {
  await renderWithRecords(today(), { today: "2026-12-28" });
  expect(screen.getByRole("link", { name: "Open Your Profile" }).getAttribute("href")).toBe("/en/data#profile");
  cleanup();
  const young = { ...PROFILE, nutrition: { ...PROFILE.nutrition, birthDate: "2015-01-01" } };
  await renderWithRecords(today(), { profile: young, today: "2026-12-28" });
  expect(screen.getByText("The targets are for adults (19 or older).")).toBeTruthy();
});

test("locked: nothing about the day, only how to unlock", async () => {
  await renderWithRecords(today(), { state: "locked" });
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
  expect(screen.queryByRole("heading", { name: "Push A" })).toBeNull();
});

test("drawn on the server, before the browser's date is known: the date waits as a skeleton, nothing else shows", () => {
  const html = renderToString(
    <ToastProvider label="Notifications" dismissLabel="Close">
      <HealthDataProvider
        locale="en"
        api={browserVaultApi({ store: createMemoryHealthStore(), indexedDB: new IDBFactory() })}
      >
        {today()}
      </HealthDataProvider>
    </ToastProvider>,
  );
  expect(html).toContain("<h1");
  expect(html).not.toContain("2026");
  expect(html).not.toContain("Push A");
});
