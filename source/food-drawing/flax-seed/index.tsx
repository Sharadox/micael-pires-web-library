import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Flax Seeds (Ground): an original drawing of glossy teardrop flax seeds.
 *
 * @example
 * <FlaxSeedDrawing title="Flax Seeds (Ground)" className="picture" />
 */
export function FlaxSeedDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <g fill="currentColor" stroke="none">
        <path d="M30 30 Q42 30 44 36 Q42 42 30 42 Q24 36 30 30 Z" />
        <path d="M54 22 Q66 22 68 28 Q66 34 54 34 Q48 28 54 22 Z" />
        <path d="M60 52 Q72 52 74 58 Q72 64 60 64 Q54 58 60 52 Z" />
        <path d="M28 62 Q40 62 42 68 Q40 74 28 74 Q22 68 28 62 Z" />
      </g>
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M44 80 Q60 76 76 82 M48 48 Q50 46 52 48" />
      </g>
    </FoodDrawingFrame>
  );
}
