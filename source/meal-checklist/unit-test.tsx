import { cleanup, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { MealChecklist } from "@sharadox/micael-pires-web-library/meal-checklist";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

const meals = () => <MealChecklist locale="en" date="2026-12-28" mealPlan={PLAN.mealPlan} recipes={PLAN.recipes} />;
const card = (title: string) => screen.getByRole("heading", { name: title }).closest("[data-card]") as HTMLElement;

test("each meal at its time with the default Easy recipe, its minutes and a link", async () => {
  await renderWithRecords(meals());
  const breakfast = card("06:30 · Breakfast");
  expect(within(breakfast).getByText("5 min of work")).toBeTruthy();
  expect(within(breakfast).getByRole("link", { name: "Open Recipe" }).getAttribute("href")).toBe(
    "/en/nutrition/recipe/porridge",
  );
  expect((within(card("12:00 · Lunch")).getByRole("switch", { name: "Special" }) as HTMLButtonElement).disabled).toBe(
    true,
  );
});

test("Special switches to the Special recipe; Eaten is kept", async () => {
  await renderWithRecords(meals());
  fireEvent.click(within(card("06:30 · Breakfast")).getByRole("switch", { name: "Special" }));
  await waitFor(() =>
    expect(within(card("06:30 · Breakfast")).getByText("10 min of work + 30 min waiting")).toBeTruthy(),
  );
  fireEvent.click(within(card("06:30 · Breakfast")).getByRole("checkbox", { name: "Eaten" }));
  expect(within(card("06:30 · Breakfast")).getByText("Saving…")).toBeTruthy();
  await waitFor(() =>
    expect(
      (within(card("06:30 · Breakfast")).getByRole("checkbox", { name: "Eaten" }) as HTMLInputElement).checked,
    ).toBe(true),
  );
  const special = within(card("06:30 · Breakfast")).getByRole("switch", { name: "Special" }) as HTMLButtonElement;
  await waitFor(() => expect(special.disabled).toBe(false));
  expect(special.getAttribute("aria-checked")).toBe("true");
  fireEvent.click(special);
  await waitFor(() => expect(within(card("06:30 · Breakfast")).getByText("5 min of work")).toBeTruthy());
});

test("a recipe chosen from the list", async () => {
  await renderWithRecords(meals());
  const lunch = card("12:00 · Lunch");
  fireEvent.click(within(lunch).getByRole("combobox", { name: "Recipe" }));
  fireEvent.click(within(lunch).getByRole("option", { name: "Rice and Beans" }));
  await waitFor(() => expect(screen.queryByText("Saving…")).toBeNull());
  expect(within(lunch).getByRole("combobox", { name: "Recipe" }).textContent).toContain("Rice and Beans");
});
