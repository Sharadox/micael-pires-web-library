import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Banana: an original drawing of a ripe banana.
 *
 * @example
 * <BananaDrawing title="Banana" className="picture" />
 */
export function BananaDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M24 30 Q22 70 62 80 Q80 82 86 74 Q60 72 46 58 Q34 46 34 28 Z" />
      <path d="M24 30 L22 22 L32 20 L34 28" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 34 Q32 62 64 74" />
      </g>
    </FoodDrawingFrame>
  );
}
