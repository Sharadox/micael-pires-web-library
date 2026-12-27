import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { figureBound } from "@sharadox/micael-pires-web-library/figure-bound";

/**
 * Moves a pose straight up or down so its lowest point (a foot, a hand, a knee, the back of the head) rests on the
 * floor (y 90), or on a surface `height` units above it (a step, a chair seat). The angles and the hip's x stay as
 * written, so poses can be written from their angles alone.
 *
 * @example
 * const squat = poseGround({ hip: { x: 50, y: 0 }, torso: 150, … }, "right"); // the feet now touch y 90
 */
export function poseGround(pose: Pose, facing: "right" | "left", height = 0): Pose {
  const shift = 90 - height - figureBound(pose, facing).bottom;
  return { ...pose, hip: { x: pose.hip.x, y: pose.hip.y + shift } };
}
