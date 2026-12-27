import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Smoked Paprika: an original drawing of a spice tin with wisps of smoke.
 *
 * @example
 * <SmokedPaprikaDrawing title="Smoked Paprika" className="picture" />
 */
export function SmokedPaprikaDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M28 44 L72 44 L72 88 L28 88 Z" />
      <path d="M26 36 L74 36 L74 44 L26 44 Z" />
      <path d="M36 66 Q50 56 64 66 Q50 76 36 66 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M40 30 Q34 24 40 18 Q46 12 40 6 M58 30 Q52 24 58 18 Q64 12 58 6" />
      </g>
    </FoodDrawingFrame>
  );
}
