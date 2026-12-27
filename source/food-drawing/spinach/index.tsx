import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Frozen Spinach: an original drawing of a spinach leaf with its veins.
 *
 * @example
 * <SpinachDrawing title="Frozen Spinach" className="picture" />
 */
export function SpinachDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M50 88 L50 70 M50 70 Q20 66 20 40 Q22 16 50 12 Q78 16 80 40 Q80 66 50 70 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M50 70 L50 20 M50 56 L34 46 M50 56 L66 46 M50 42 L38 34 M50 42 L62 34" />
      </g>
    </FoodDrawingFrame>
  );
}
