import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { emptyHealthDay } from "@sharadox/micael-pires-web-library/health-day";
import { setMeal } from "@sharadox/micael-pires-web-library/health-day-change";
import { ShoppingCard } from "@sharadox/micael-pires-web-library/shopping-card";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("seven days of the defaults by aisle, additions marked; the chosen recipes once open", async () => {
  const card = <ShoppingCard locale="en" mealPlan={PLAN.mealPlan} recipes={PLAN.recipes} foods={PLAN.foods} />;
  await renderWithRecords(card, { state: "locked" });
  const grains = within(screen.getByRole("list", { name: "Grains" })).getByRole("listitem").textContent;
  expect(
    within(screen.getByRole("list", { name: "Grains" }))
      .getByRole("link", { name: "Oats" })
      .getAttribute("href"),
  ).toBe("/en/nutrition/food/oats");
  const legumes = within(screen.getByRole("list", { name: "Legumes" })).getByRole("listitem");
  expect(legumes.textContent).toContain("Black Beans");
  expect(within(legumes).getByText("Added by the Plan")).toBeTruthy();
  cleanup();
  const day = setMeal(emptyHealthDay("2026-12-28"), "breakfast", { recipe: "baked-oats", servings: 2, done: false });
  await renderWithRecords(card, { days: [day] });
  expect(within(screen.getByRole("list", { name: "Grains" })).getByRole("listitem").textContent).not.toBe(grains);
});
