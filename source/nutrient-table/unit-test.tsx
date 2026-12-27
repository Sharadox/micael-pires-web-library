import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { NutrientTable } from "@sharadox/micael-pires-web-library/nutrient-table";

afterEach(cleanup);

test("each nutrient given, in display order, in its unit", () => {
  render(<NutrientTable locale="pt" nutrients={{ fiberGrams: 7.25, energyKilocalories: 1234 }} label="Por Dose" />);
  const terms = [...screen.getByLabelText("Por Dose").querySelectorAll("dt")].map((term) => term.textContent);
  expect(terms).toEqual(["Energia", "Fibra"]);
  expect(screen.getByText("1234 kcal")).toBeTruthy();
});
