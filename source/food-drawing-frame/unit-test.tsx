import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

test("draws a round-capped monochrome image named by its title", () => {
  render(
    <FoodDrawingFrame title="Kiwi">
      <circle cx="50" cy="50" r="30" />
    </FoodDrawingFrame>,
  );
  const image = screen.getByRole("img", { name: "Kiwi" });
  expect(image.getAttribute("stroke")).toBe("currentColor");
  expect(image.getAttribute("fill")).toBe("none");
  expect(image.getAttribute("stroke-linecap")).toBe("round");
  expect(image.getAttribute("stroke-linejoin")).toBe("round");
  expect(image.getAttribute("class")).toBeNull();
});

test("softens the far side with the middleground color", () => {
  expect(FOOD_DRAWING_SOFT).toEqual({
    color: "var(--middleground, currentColor)",
    opacity: "var(--middleground-opacity, 0.45)",
  });
});
