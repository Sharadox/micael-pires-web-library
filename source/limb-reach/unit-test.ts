import { expect, test } from "vitest";
import { limbReach } from "@sharadox/micael-pires-web-library/limb-reach";

const LENGTH = { upper: 18, lower: 18 };
const end = (from: { x: number; y: number }, angles: { upper: number; lower: number }, side = 1) => {
  const radians = (angle: number) => (angle * Math.PI) / 180;
  const middle = {
    x: from.x + side * LENGTH.upper * Math.sin(radians(angles.upper)),
    y: from.y + LENGTH.upper * Math.cos(radians(angles.upper)),
  };
  return {
    middle,
    end: {
      x: middle.x + side * LENGTH.lower * Math.sin(radians(angles.lower)),
      y: middle.y + LENGTH.lower * Math.cos(radians(angles.lower)),
    },
  };
};

test("finds the two angles that put the end of a limb on a point, bending the way asked", () => {
  const hip = { x: 50, y: 60 };
  const ankle = { x: 55, y: 90 };
  const forward = limbReach(hip, ankle, LENGTH, "counterclockwise", "right");
  expect(end(hip, forward).end).toEqual({ x: expect.closeTo(55), y: expect.closeTo(90) });
  expect(end(hip, forward).middle.x).toBeGreaterThan(55);
  const backward = limbReach(hip, ankle, LENGTH, "clockwise", "right");
  expect(end(hip, backward).end).toEqual({ x: expect.closeTo(55), y: expect.closeTo(90) });
  expect(end(hip, backward).middle.x).toBeLessThan(50);
});

test("mirrors when facing left: the same bend still points the middle joint toward the face", () => {
  const hip = { x: 50, y: 60 };
  const ankle = { x: 45, y: 90 };
  const angles = limbReach(hip, ankle, LENGTH, "counterclockwise", "left");
  const placed = end(hip, angles, -1);
  expect(placed.end).toEqual({ x: expect.closeTo(45), y: expect.closeTo(90) });
  expect(placed.middle.x).toBeLessThan(45);
});

test("points straight at a point out of reach, and stays bent at a point too close", () => {
  expect(limbReach({ x: 50, y: 50 }, { x: 50, y: 100 }, LENGTH, "counterclockwise", "right")).toEqual({
    upper: 0,
    lower: 0,
  });
  const folded = limbReach({ x: 50, y: 50 }, { x: 50, y: 50 }, LENGTH, "counterclockwise", "right");
  expect(Number.isFinite(folded.upper) && Number.isFinite(folded.lower)).toBe(true);
});
