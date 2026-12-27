import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Red Pepper: an original drawing of a sweet red pepper.
 *
 * @example
 * <RedPepperDrawing title="Red Pepper" className="picture" />
 */
export function RedPepperDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M30 36 Q50 28 70 36 Q82 46 76 66 Q70 84 60 84 Q54 80 50 84 Q46 80 40 84 Q30 84 24 66 Q18 46 30 36 Z" />
      <path d="M50 32 L50 22 Q52 16 60 16" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M50 38 Q46 60 50 80 M38 42 Q32 60 38 78 M62 42 Q68 60 62 78" />
      </g>
    </FoodDrawingFrame>
  );
}
