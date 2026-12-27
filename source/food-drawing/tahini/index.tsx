import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Tahini: an original drawing of a jar of tahini with a drip and sesame seeds.
 *
 * @example
 * <TahiniDrawing title="Tahini" className="picture" />
 */
export function TahiniDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M26 34 L66 34 L66 86 L26 86 Z" />
      <path d="M24 22 L68 22 L68 34 L24 34 Z" />
      <path d="M40 34 L40 46 Q40 50 44 50 Q48 50 48 46 L48 34" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M80 50 Q84 54 80 60 Q76 54 80 50 Z M78 70 Q82 74 78 80 Q74 74 78 70 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
