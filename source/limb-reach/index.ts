import type { Limb } from "@sharadox/training-web-library/movement-figure/type";
import type { Point } from "@sharadox/training-web-library/pose-point/type";
import type { LimbBend } from "@sharadox/micael-pires-web-library/limb-reach/type";

const DEGREE = 180 / Math.PI;

/**
 * The two absolute angles (the movement figure's convention: degrees from straight down, counterclockwise facing
 * right) that make a two-segment limb starting at `from` end at `to`. The middle joint sticks out the way `bend`
 * says, as seen facing right: a standing knee bends `counterclockwise` (forward), an elbow in a push-up `clockwise`
 * (back). A point out of reach gets the limb pointing straight at it.
 *
 * @example
 * limbReach({ x: 50, y: 60 }, { x: 55, y: 90 }, { upper: 18, lower: 18 }, "counterclockwise", "right"); // a bent knee
 */
export function limbReach(
  from: Point,
  to: Point,
  length: { upper: number; lower: number },
  bend: LimbBend,
  facing: "right" | "left",
): Limb {
  const side = facing === "right" ? 1 : -1;
  const across = side * (to.x - from.x);
  const down = to.y - from.y;
  const reach = Math.min(
    Math.max(Math.hypot(across, down), Math.abs(length.upper - length.lower) + 0.001),
    length.upper + length.lower,
  );
  const direction = Math.atan2(across, down) * DEGREE;
  const cosine = (length.upper ** 2 + reach ** 2 - length.lower ** 2) / (2 * length.upper * reach);
  const opening = Math.acos(Math.min(Math.max(cosine, -1), 1)) * DEGREE;
  const upper = direction + (bend === "counterclockwise" ? opening : -opening);
  const radians = upper / DEGREE;
  const middleAcross = length.upper * Math.sin(radians);
  const middleDown = length.upper * Math.cos(radians);
  const lower = Math.atan2(across - middleAcross, down - middleDown) * DEGREE;
  return { upper: round(upper), lower: round(lower) };
}

const round = (angle: number) => Math.round(angle * 1000) / 1000 + 0;
