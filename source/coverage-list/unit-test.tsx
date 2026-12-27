import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { CoverageList } from "@sharadox/micael-pires-web-library/coverage-list";
import type { NutrientCoverage } from "@sharadox/nutrition-web-library/nutrient-coverage/type";

afterEach(cleanup);

const COVERAGE: NutrientCoverage[] = [
  { nutrient: "proteinGrams", amount: 60, minimum: 120, share: 0.5, state: "below", source: "s" },
  { nutrient: "sodiumMilligrams", amount: 3000, maximum: 2000, share: 1.5, state: "above", source: "s" },
  {
    nutrient: "vitaminB12Micrograms",
    amount: 0,
    minimum: 2.4,
    share: 0,
    state: "below",
    source: "s",
    hardFromFood: true,
  },
  { nutrient: "cholineMilligrams", amount: 200, minimum: 550, share: 0.36, state: "below", source: "s" },
  {
    nutrient: "vitaminDMicrograms",
    amount: 1,
    minimum: 15,
    maximum: 100,
    share: 0.07,
    state: "below",
    source: "s",
    hardFromFood: true,
  },
  { nutrient: "fiberGrams", amount: 40, minimum: 35, share: 1.14, state: "within", source: "s" },
];

test("each nutrient with its amount against its target, and the honest notes", () => {
  render(<CoverageList locale="en" coverage={COVERAGE} label="Today" />);
  const list = screen.getByRole("list", { name: "Today" });
  expect(within(list).getAllByRole("listitem")).toHaveLength(6);
  expect(screen.getByRole("progressbar", { name: "Protein" }).getAttribute("aria-valuenow")).toBe("50");
  expect(screen.getByText("60 g of 120 g")).toBeTruthy();
  expect(screen.getByText("3,000 mg of 2,000 mg")).toBeTruthy();
  expect(screen.getByText(/mostly from the iodized salt/)).toBeTruthy();
  expect(screen.getByText("Covered by Your Prescription")).toBeTruthy();
  expect(screen.queryByRole("progressbar", { name: "Vitamin B12" })).toBeNull();
  expect(screen.getByText(/Undercounted/)).toBeTruthy();
  expect(screen.getByText(/ask your doctor about a blood test/)).toBeTruthy();
  expect(screen.getByText("40 g of 35 g")).toBeTruthy();
});

test("only the nutrients asked for, in their order, in Portuguese", () => {
  render(
    <CoverageList
      locale="pt"
      coverage={COVERAGE}
      nutrients={["fiberGrams", "proteinGrams", "ironMilligrams"]}
      label="Hoje"
    />,
  );
  const items = within(screen.getByRole("list", { name: "Hoje" })).getAllByRole("listitem");
  expect(items.map((item) => item.querySelector("span")!.textContent)).toEqual(["Fibra", "Proteína"]);
  expect(screen.getByText("40 g de 35 g")).toBeTruthy();
});
