import { cleanup, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { RecipePage } from "@sharadox/micael-pires-web-library/recipe-page";
import { DRAWINGS, PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("every part of a recipe, and the owner's own photo", async () => {
  const plan = {
    ...PLAN,
    recipes: PLAN.recipes.map((recipe) =>
      recipe.identifier === "baked-oats"
        ? {
            ...recipe,
            keepsDays: 3,
            minutes: { active: 10, waiting: 30 },
            tips: [{ en: "Bake two trays.", pt: "Asse dois tabuleiros." }],
            ingredients: recipe.ingredients.map((ingredient, index) =>
              index === 0 ? { ...ingredient, optional: true } : ingredient,
            ),
          }
        : recipe,
    ),
  };
  await renderWithRecords(<RecipePage locale="en" plan={plan} drawings={DRAWINGS} identifier="baked-oats" />);
  expect(screen.getByText("Bake two trays.")).toBeTruthy();
  expect(screen.getByText("Keeps 3 days in the fridge")).toBeTruthy();
  expect(screen.getByText("Optional")).toBeTruthy();
  expect(screen.getByText("10 min of work + 30 min waiting")).toBeTruthy();
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Baked Oats");
  expect(screen.getByText("Special")).toBeTruthy();
  const ingredients = screen.getByRole("list", { name: "Ingredients" });
  expect(within(ingredients).getAllByRole("link")[0]!.getAttribute("href")).toMatch(/^\/en\/nutrition\/food\//);
  expect(screen.getByLabelText("Per Serving")).toBeTruthy();
  await waitFor(() => expect(screen.getByRole("button", { name: "Add Your Own Photo" })).toBeTruthy());
});

test("a recipe without tips, waiting or keeping; an unknown one throws", async () => {
  await renderWithRecords(<RecipePage locale="pt" plan={PLAN} drawings={DRAWINGS} identifier="rice-and-beans" />, {
    locale: "pt",
  });
  expect(screen.queryByRole("heading", { name: "Dicas" })).toBeNull();
  expect(() => RecipePage({ locale: "en", plan: PLAN, drawings: DRAWINGS, identifier: "nope" })).toThrow(
    'Unknown recipe "nope".',
  );
});
