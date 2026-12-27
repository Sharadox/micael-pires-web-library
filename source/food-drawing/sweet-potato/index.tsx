import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Sweet Potato: an original drawing of a long sweet potato.
 *
 * @example
 * <SweetPotatoDrawing title="Sweet Potato" className="picture" />
 */
export function SweetPotatoDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M12 56 Q20 34 50 32 Q80 32 90 46 Q84 66 54 70 Q26 72 12 56 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 46 Q34 50 30 56 M50 42 Q54 48 50 56 M70 42 Q74 48 70 56" />
        <path d="M8 58 L12 56 M90 46 L94 42" />
      </g>
    </FoodDrawingFrame>
  );
}
