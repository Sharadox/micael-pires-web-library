import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Peanut Butter (100% Peanuts): an original drawing of a jar of peanut butter with a peanut.
 *
 * @example
 * <PeanutButterDrawing title="Peanut Butter (100% Peanuts)" className="picture" />
 */
export function PeanutButterDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M22 34 L62 34 L62 86 L22 86 Z" />
      <path d="M20 22 L64 22 L64 34 L20 34 Z" />
      <path d="M30 58 Q42 50 54 58" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M74 50 Q82 50 82 60 Q80 66 78 68 Q82 72 82 78 Q80 88 72 86 Q64 84 66 76 Q68 70 70 68 Q66 64 68 56 Q70 50 74 50 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
