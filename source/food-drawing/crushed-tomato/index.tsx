import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Canned Crushed Tomato: an original drawing of a can of crushed tomato with a tomato on top.
 *
 * @example
 * <CrushedTomatoDrawing title="Canned Crushed Tomato" className="picture" />
 */
export function CrushedTomatoDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M26 46 L26 86 Q50 92 74 86 L74 46" />
      <ellipse cx="50" cy="46" rx="24" ry="6" />
      <path d="M50 38 Q30 38 32 24 Q36 12 50 14 Q64 12 68 24 Q70 38 50 38 Z" />
      <path d="M44 14 L50 18 L56 14 M50 18 L50 10" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M26 66 Q50 72 74 66" />
      </g>
    </FoodDrawingFrame>
  );
}
