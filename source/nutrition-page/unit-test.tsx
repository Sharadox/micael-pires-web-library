import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { NutritionPage } from "@sharadox/micael-pires-web-library/nutrition-page";
import { DRAWINGS, PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("targets, the meal plan's choices and habits, recipes by style, foods by aisle, shopping, guidance, sources", async () => {
  await renderWithRecords(<NutritionPage locale="en" plan={PLAN} drawings={DRAWINGS} />, { profile: PROFILE });
  expect(screen.getByRole("heading", { name: "Each Day" })).toBeTruthy();
  const breakfast = screen
    .getAllByRole("heading", { name: "06:30 · Breakfast" })[0]!
    .closest("[data-card]") as HTMLElement;
  expect(within(breakfast).getByRole("link", { name: "Baked Oats" }).getAttribute("href")).toBe(
    "/en/nutrition/recipe/baked-oats",
  );
  expect(screen.getByText("06:30 · Vitamin B12")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "Special Recipes" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Open: Baked Oats" })).toBeTruthy();
  expect(screen.getAllByRole("heading", { name: "Legumes" }).length).toBe(2);
  expect(screen.getByRole("heading", { name: "Shopping List" })).toBeTruthy();
  expect(screen.getByText("Water")).toBeTruthy();
  expect(within(screen.getByRole("list", { name: "Sources" })).getByRole("link", { name: "B Report" })).toBeTruthy();
});
