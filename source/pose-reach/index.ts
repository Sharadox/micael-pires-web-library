import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import { posePoint } from "@sharadox/training-web-library/pose-point";
import { SEGMENT_LENGTH } from "@sharadox/training-web-library/segment-length";
import { limbReach } from "@sharadox/micael-pires-web-library/limb-reach";
import type { LimbTarget, PoseDraft } from "@sharadox/micael-pires-web-library/pose-reach/type";

const ARM = { upper: SEGMENT_LENGTH.upperArm, lower: SEGMENT_LENGTH.forearm };
const LEG = { upper: SEGMENT_LENGTH.thigh, lower: SEGMENT_LENGTH.shin };

/**
 * Turns a draft into a pose: every limb given as a target (a hand on the floor, a foot on a step) gets the angles
 * that put it there, so hands and feet stay planted from one pose to the next while the body moves.
 *
 * @example
 * poseReach({ hip: { x: 40, y: 75 }, torso: 100, head: 100,
 *   arm: { near: { to: { x: 62, y: 90 }, bend: "clockwise" }, far: { to: { x: 62, y: 90 }, bend: "clockwise" } },
 *   leg: { near: { upper: -80, lower: -80, foot: 10 }, far: { upper: -80, lower: -80, foot: 10 } } }, "right");
 */
export function poseReach(draft: PoseDraft, facing: "right" | "left"): Pose {
  const shoulder = posePoint({ ...draft, arm: STILL_ARMS, leg: STILL_LEGS }, facing)["near-shoulder"];
  const arm = (limb: Limb | LimbTarget): Limb =>
    "to" in limb ? limbReach(shoulder, limb.to, ARM, limb.bend, facing) : limb;
  const leg = (limb: Leg | (LimbTarget & { foot: number })): Leg =>
    "to" in limb ? { ...limbReach(draft.hip, limb.to, LEG, limb.bend, facing), foot: limb.foot } : limb;
  return {
    hip: draft.hip,
    torso: draft.torso,
    head: draft.head,
    arm: { near: arm(draft.arm.near), far: arm(draft.arm.far) },
    leg: { near: leg(draft.leg.near), far: leg(draft.leg.far) },
  };
}

const STILL_ARMS = { near: { upper: 0, lower: 0 }, far: { upper: 0, lower: 0 } };
const STILL_LEGS = { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } };
