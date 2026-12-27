import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Mandarin: an original drawing of a mandarin with a leaf.
 *
 * @example
 * <MandarinDrawing title="Mandarin" className="picture" />
 */
export function MandarinDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <circle cx="50" cy="56" r="30" />
      <path d="M50 26 L52 18 M52 20 Q66 10 76 18 Q66 28 52 20 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M50 30 Q42 56 50 82 M50 30 Q62 56 50 82 M24 50 Q50 58 76 50" />
      </g>
    </FoodDrawingFrame>
  );
}
