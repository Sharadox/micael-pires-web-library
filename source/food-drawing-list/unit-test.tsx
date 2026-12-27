import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { foodDrawing } from "@sharadox/micael-pires-web-library/food-drawing-list";

test("renders every food's drawing as an image named by its title", () => {
  for (const food of FOOD_LIST) {
    const Drawing = foodDrawing(food.identifier)!;
    const { unmount } = render(<Drawing title={food.title.en} className="picture" />);
    const image = screen.getByRole("img", { name: food.title.en });
    expect(image.getAttribute("viewBox")).toBe("0 0 100 100");
    expect(image.getAttribute("class")).toContain("picture");
    expect(image.querySelectorAll("path, circle, ellipse").length, food.identifier).toBeGreaterThan(0);
    unmount();
  }
});

test("finds no drawing for an unknown identifier, nor for an inherited property", () => {
  expect(foodDrawing("onion")).toBeUndefined();
  expect(foodDrawing("toString")).toBeUndefined();
});
