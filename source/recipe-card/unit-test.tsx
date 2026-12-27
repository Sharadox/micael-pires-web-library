import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { RecipeCard } from "@sharadox/micael-pires-web-library/recipe-card";
import { DRAWINGS, PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);

test("drawing, title, style, minutes and one serving's numbers, with a link", () => {
  render(<RecipeCard locale="en" recipe={PLAN.recipes[0]!} foods={PLAN.foods} drawing={DRAWINGS.recipe} />);
  expect(screen.getByRole("heading", { name: "Porridge" })).toBeTruthy();
  expect(screen.getByRole("img", { name: "A bowl" })).toBeTruthy();
  expect(screen.getByText("Easy")).toBeTruthy();
  expect(document.body.textContent).toMatch(/Per Serving: \d+ kcal · [\d.]+ g · [\d.]+ g/);
  expect(screen.getByRole("link", { name: "Open: Porridge" }).getAttribute("href")).toBe(
    "/en/nutrition/recipe/porridge",
  );
  cleanup();
  render(<RecipeCard locale="pt" recipe={PLAN.recipes[1]!} foods={PLAN.foods} drawing={DRAWINGS.recipe} />);
  expect(screen.getByText("Especial")).toBeTruthy();
  cleanup();
  render(
    <RecipeCard
      locale="en"
      recipe={{ ...PLAN.recipes[2]!, ingredients: [] }}
      foods={PLAN.foods}
      drawing={DRAWINGS.recipe}
    />,
  );
  expect(document.body.textContent).toContain("Per Serving: 0 kcal · 0 g · 0 g");
});
