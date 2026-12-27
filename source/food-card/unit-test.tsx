import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { FoodCard } from "@sharadox/micael-pires-web-library/food-card";
import { DRAWINGS, PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);

test("drawing, title, aisle, usual or added, and a link", () => {
  render(<FoodCard locale="en" food={PLAN.foods[0]!} drawing={DRAWINGS.food} />);
  expect(screen.getByRole("img", { name: "Oats" })).toBeTruthy();
  expect(screen.getByText("Grains")).toBeTruthy();
  expect(screen.getByText("Already in Your Shopping")).toBeTruthy();
  expect(screen.getByRole("link", { name: "Open: Oats" }).getAttribute("href")).toBe("/en/nutrition/food/oats");
  cleanup();
  render(<FoodCard locale="pt" food={PLAN.foods[2]!} drawing={DRAWINGS.food} />);
  expect(screen.getByText("Acrescentado pelo Plano")).toBeTruthy();
});
