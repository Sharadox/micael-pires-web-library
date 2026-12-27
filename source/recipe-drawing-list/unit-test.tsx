import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";
import { recipeDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing-list";

test("renders every recipe's drawing as an image named by its title, in its dish", () => {
  for (const recipe of RECIPE_LIST) {
    const Drawing = recipeDrawing(recipe.identifier)!;
    const { unmount } = render(<Drawing title={recipe.title.pt} className="picture" />);
    const image = screen.getByRole("img", { name: recipe.title.pt });
    expect(image.getAttribute("viewBox")).toBe("0 0 100 100");
    expect(image.getAttribute("class")).toBe("picture");
    expect(image.querySelectorAll("path").length, recipe.identifier).toBeGreaterThanOrEqual(2);
    unmount();
  }
});

test("finds no drawing for an unknown identifier", () => {
  expect(recipeDrawing("garlic-bread")).toBeUndefined();
  expect(recipeDrawing("constructor")).toBeUndefined();
});
