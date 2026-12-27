import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Ground Turmeric: an original drawing of a knobby turmeric root.
 *
 * @example
 * <TurmericDrawing title="Ground Turmeric" className="picture" />
 */
export function TurmericDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M16 60 Q16 48 30 48 L56 46 Q62 34 72 36 Q80 40 74 50 Q86 54 84 64 Q80 72 66 68 L30 70 Q16 72 16 60 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 54 L30 64 M44 52 L44 64 M58 52 L58 64" />
        <circle cx="34" cy="84" r="5" />
      </g>
    </FoodDrawingFrame>
  );
}
