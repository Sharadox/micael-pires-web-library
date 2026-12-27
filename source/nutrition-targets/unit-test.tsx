import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { NutritionTargets, rangeText } from "@sharadox/micael-pires-web-library/nutrition-targets";
import { PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const SOURCES = [
  { identifier: "iom-micronutrients-2001", title: "Micronutrients", authors: "IOM", address: "https://example.org/m" },
];

test("energy at rest and each day, every range with its source, the honest notes", async () => {
  await renderWithRecords(<NutritionTargets locale="en" sources={SOURCES} />, { profile: PROFILE });
  expect(screen.getByRole("heading", { name: "At Rest" })).toBeTruthy();
  const list = screen.getByRole("list", { name: "Your Daily Targets" });
  const iodine = within(list).getByText("Iodine").closest("li")!;
  expect(within(iodine).getByText(/^150 µg to 1[ ,.]?100 µg$/)).toBeTruthy();
  expect(within(iodine).getByRole("link", { name: "Micronutrients" }).getAttribute("href")).toBe(
    "#source-iom-micronutrients-2001",
  );
  const b12 = within(list).getByText("Vitamin B12").closest("li")!;
  expect(within(b12).getByText("Covered by Your Prescription")).toBeTruthy();
  expect(within(b12).queryByText("Hard From Food Alone")).toBeNull();
  expect(within(list).getAllByText("Hard From Food Alone").length).toBeGreaterThan(0);
});

test("no profile, too young, and locked", async () => {
  await renderWithRecords(<NutritionTargets locale="en" sources={SOURCES} />);
  expect(screen.getByRole("heading", { name: "Your Numbers First" })).toBeTruthy();
  cleanup();
  await renderWithRecords(<NutritionTargets locale="en" sources={SOURCES} />, {
    profile: { ...PROFILE, nutrition: { ...PROFILE.nutrition, birthDate: "2015-01-01" } },
  });
  expect(screen.getByText("The targets are for adults (19 or older).")).toBeTruthy();
  cleanup();
  await renderWithRecords(<NutritionTargets locale="en" sources={SOURCES} />, { state: "locked" });
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
});

test("ranges in words", () => {
  expect(rangeText({ nutrient: "fiberGrams", minimum: 38, source: "x" }, "en")).toMatch(/^At least 38/);
  expect(rangeText({ nutrient: "sodiumMilligrams", maximum: 2300, source: "x" }, "pt")).toMatch(/^No máximo 2300/);
  expect(rangeText({ nutrient: "sodiumMilligrams", source: "x" }, "en")).toMatch(/^At most 0/);
});
