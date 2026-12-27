import { expect, test } from "vitest";
import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { figureBound } from "@sharadox/micael-pires-web-library/figure-bound";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const SQUAT: Pose = {
  hip: { x: 50, y: 10 },
  torso: 150,
  head: 170,
  arm: { near: { upper: 90, lower: 90 }, far: { upper: 90, lower: 90 } },
  leg: { near: { upper: 80, lower: -20, foot: 90 }, far: { upper: 80, lower: -20, foot: 90 } },
};

test("moves a pose up or down so its lowest point rests on the floor, keeping its angles and its x", () => {
  const grounded = poseGround(SQUAT, "right");
  expect(figureBound(grounded, "right").bottom).toBeCloseTo(90);
  expect(grounded.hip.x).toBe(50);
  expect(grounded.leg).toEqual(SQUAT.leg);
  expect(poseGround(SQUAT, "left").hip.y).toBeCloseTo(grounded.hip.y);
});

test("rests on a raised surface when given its height above the floor", () => {
  expect(figureBound(poseGround(SQUAT, "right", 10), "right").bottom).toBeCloseTo(80);
});

test("counts the bottom of the head, so a figure lying on its back rests its head on the floor", () => {
  const lying: Pose = {
    hip: { x: 60, y: 0 },
    torso: -90,
    head: -90,
    arm: { near: { upper: 90, lower: 90 }, far: { upper: 90, lower: 90 } },
    leg: { near: { upper: 90, lower: 90, foot: 180 }, far: { upper: 90, lower: 90, foot: 180 } },
  };
  const grounded = poseGround(lying, "right");
  expect(grounded.hip.y).toBeCloseTo(85);
});
