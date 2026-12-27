import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { Point } from "@sharadox/training-web-library/pose-point/type";
import type { LimbBend } from "@sharadox/micael-pires-web-library/limb-reach/type";

/** Where a hand (or an ankle) should be, in the drawing's coordinates, and which way its elbow (or knee) bends. */
export type LimbTarget = { to: Point; bend: LimbBend };

/** A pose whose limbs are given either as angles or as targets for the hand or ankle. */
export type PoseDraft = Omit<Pose, "arm" | "leg"> & {
  arm: { near: Limb | LimbTarget; far: Limb | LimbTarget };
  leg: { near: Leg | (LimbTarget & { foot: number }); far: Leg | (LimbTarget & { foot: number }) };
};
