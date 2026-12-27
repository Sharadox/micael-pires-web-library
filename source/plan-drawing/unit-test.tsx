import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { PlanPicture } from "@sharadox/micael-pires-web-library/plan-drawing";
import { DRAWINGS, PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);
const recipe = (identifier: string) => PLAN.recipes.find((item) => item.identifier === identifier)!;

test("a drawing, a credited photo, or nothing", () => {
  const { container, rerender } = render(
    <PlanPicture
      locale="en"
      picture={{ kind: "drawing", source: "porridge", alternative: { en: "A bowl", pt: "Uma taça" } }}
      find={DRAWINGS.recipe}
      title="Porridge"
    />,
  );
  expect(screen.getByRole("img", { name: "A bowl" })).toBeTruthy();
  rerender(
    <PlanPicture
      locale="en"
      picture={{ kind: "drawing", source: "porridge", alternative: { en: "", pt: "" } }}
      find={DRAWINGS.recipe}
      title="Porridge"
    />,
  );
  expect(screen.getByRole("img", { name: "Porridge" })).toBeTruthy();
  rerender(
    <PlanPicture
      locale="en"
      picture={{ kind: "drawing", source: "unknown", alternative: { en: "x", pt: "x" } }}
      find={DRAWINGS.recipe}
      title="X"
    />,
  );
  expect(container.innerHTML).toBe("");
  rerender(
    <PlanPicture
      locale="pt"
      picture={recipe("baked-oats").picture}
      find={DRAWINGS.recipe}
      title="Baked"
      className="big"
    />,
  );
  expect(screen.getByRole("img", { name: "Baked oats (pt)" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "Fotografia: A. Person, CC BY 4.0" }).getAttribute("target")).toBe("_blank");
  rerender(<PlanPicture locale="en" picture={{ kind: "none" }} find={DRAWINGS.recipe} title="None" />);
  expect(container.innerHTML).toBe("");
});
