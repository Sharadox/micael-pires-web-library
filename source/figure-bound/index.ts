import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import { posePoint } from "@sharadox/training-web-library/pose-point";
import { SEGMENT_LENGTH } from "@sharadox/training-web-library/segment-length";
import type { FigureBound } from "@sharadox/micael-pires-web-library/figure-bound/type";

/**
 * The box around a posed figure: every joint (toes included) and the whole circle of the head, so a test can check
 * that a drawing stays inside its 100 × 100 frame and stands on the floor (its `bottom` at y 90).
 *
 * @example
 * figureBound(standingPose, "right").bottom; // 90: the feet on the floor
 */
export function figureBound(pose: Pose, facing: "right" | "left"): FigureBound {
  const points = Object.values(posePoint(pose, facing));
  const { head } = posePoint(pose, facing);
  const radius = SEGMENT_LENGTH.headRadius;
  const xs = [...points.map((point) => point.x), head.x - radius, head.x + radius];
  const ys = [...points.map((point) => point.y), head.y - radius, head.y + radius];
  return { left: Math.min(...xs), right: Math.max(...xs), top: Math.min(...ys), bottom: Math.max(...ys) };
}
