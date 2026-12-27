import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Potatoes: an original drawing of a potato with its eyes.
 *
 * @example
 * <PotatoDrawing title="Potatoes" className="picture" />
 */
export function PotatoDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M20 52 Q18 28 46 26 Q76 24 82 46 Q86 72 56 78 Q22 82 20 52 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M36 42 Q38 40 40 42 M60 38 Q62 36 64 38 M50 58 Q52 56 54 58 M68 62 Q70 60 72 62 M32 62 Q34 60 36 62" />
      </g>
    </FoodDrawingFrame>
  );
}
