import { cleanup, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { FoodPage } from "@sharadox/micael-pires-web-library/food-page";
import { DRAWINGS, PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("every part of a food and the recipes it goes into", async () => {
  const plan = {
    ...PLAN,
    foods: PLAN.foods.map((food) =>
      food.identifier === "oats" ? { ...food, storage: { en: "Dry and closed.", pt: "Seco e fechado." } } : food,
    ),
  };
  await renderWithRecords(<FoodPage locale="en" plan={plan} drawings={DRAWINGS} identifier="oats" />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Oats");
  expect(screen.getByText("Already in Your Shopping")).toBeTruthy();
  expect(screen.getByText("Dry and closed.")).toBeTruthy();
  expect(screen.getByLabelText("Per 100 g")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Open: Porridge" })).toBeTruthy();
  expect(screen.getByText(/^Numbers from /)).toBeTruthy();
});

test("a food in no recipe; an unknown one throws", async () => {
  const plan = { ...PLAN, recipes: [] };
  await renderWithRecords(<FoodPage locale="pt" plan={plan} drawings={DRAWINGS} identifier="black-beans" />, {
    locale: "pt",
  });
  expect(screen.getByText("Ainda em nenhuma receita: coma-o como lanche ou acompanhamento.")).toBeTruthy();
  expect(() => FoodPage({ locale: "en", plan: PLAN, drawings: DRAWINGS, identifier: "nope" })).toThrow(
    'Unknown food "nope".',
  );
});
