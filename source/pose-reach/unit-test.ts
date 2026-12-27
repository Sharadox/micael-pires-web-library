import { expect, test } from "vitest";
import { posePoint } from "@sharadox/training-web-library/pose-point";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

test("turns targets for the hands and ankles into the angles of a pose, keeping limbs given as angles", () => {
  const pose = poseReach(
    {
      hip: { x: 40, y: 75 },
      torso: 100,
      head: 100,
      arm: {
        near: { to: { x: 62, y: 90 }, bend: "clockwise" },
        far: { upper: 0, lower: 0 },
      },
      leg: {
        near: { to: { x: 10, y: 88 }, bend: "counterclockwise", foot: 10 },
        far: { upper: -80, lower: -80, foot: 10 },
      },
    },
    "right",
  );
  const point = posePoint(pose, "right");
  expect(point["near-hand"]).toEqual({ x: expect.closeTo(62), y: expect.closeTo(90) });
  expect(point["near-ankle"]).toEqual({ x: expect.closeTo(10), y: expect.closeTo(88) });
  expect(pose.arm.far).toEqual({ upper: 0, lower: 0 });
  expect(pose.leg.far).toEqual({ upper: -80, lower: -80, foot: 10 });
  expect(pose.leg.near.foot).toBe(10);
});
