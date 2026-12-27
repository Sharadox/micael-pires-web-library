import { expect, test } from "vitest";
import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { STANDING_HIP_HEIGHT } from "@sharadox/training-web-library/segment-length";
import { figureBound } from "@sharadox/micael-pires-web-library/figure-bound";

const STANDING: Pose = {
  hip: { x: 50, y: STANDING_HIP_HEIGHT },
  torso: 180,
  head: 180,
  arm: { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } },
  leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
};

test("is the box around every joint and the whole head of a posed figure", () => {
  expect(figureBound(STANDING, "right")).toEqual({
    left: expect.closeTo(45),
    right: expect.closeTo(56),
    top: expect.closeTo(15),
    bottom: expect.closeTo(90),
  });
  expect(figureBound(STANDING, "left").left).toBeCloseTo(44);
});
