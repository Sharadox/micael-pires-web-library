import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";
import type { RecipeDrawingVesselKind } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel/type";

test("draws each dish with a front outline and a softer far side", () => {
  const kinds: RecipeDrawingVesselKind[] = ["bowl", "plate", "jar", "glass", "box", "tray", "pot"];
  const outlines = new Set<string>();
  for (const kind of kinds) {
    const { container, unmount } = render(
      <svg>
        <RecipeDrawingVessel kind={kind} />
      </svg>,
    );
    const paths = container.querySelectorAll("path");
    expect(paths.length).toBe(2);
    outlines.add(paths[0]!.getAttribute("d")!);
    expect((paths[1]!.parentElement as unknown as SVGGElement).style.opacity).toBe("var(--middleground-opacity, 0.45)");
    unmount();
  }
  expect(outlines.size).toBe(kinds.length);
});
