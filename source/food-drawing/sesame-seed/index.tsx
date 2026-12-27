import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Sesame Seeds: an original drawing of small scattered sesame seeds.
 *
 * @example
 * <SesameSeedDrawing title="Sesame Seeds" className="picture" />
 */
export function SesameSeedDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M30 24 Q36 30 30 38 Q24 30 30 24 Z" />
      <path d="M56 20 Q62 26 56 34 Q50 26 56 20 Z" />
      <path d="M44 46 Q50 52 44 60 Q38 52 44 46 Z" />
      <path d="M70 46 Q76 52 70 60 Q64 52 70 46 Z" />
      <path d="M32 68 Q38 74 32 82 Q26 74 32 68 Z" />
      <path d="M60 70 Q66 76 60 84 Q54 76 60 70 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M78 28 L82 30 M18 52 L22 54 M84 76 L86 80" />
      </g>
    </FoodDrawingFrame>
  );
}
