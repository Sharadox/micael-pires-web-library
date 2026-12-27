import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Fresh Ginger: an original drawing of a knobby ginger root.
 *
 * @example
 * <GingerDrawing title="Fresh Ginger" className="picture" />
 */
export function GingerDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 62 Q14 50 28 52 Q30 40 42 42 Q48 30 60 36 Q62 48 54 54 Q68 50 76 56 Q88 58 86 70 Q80 80 62 76 Q44 80 30 76 Q14 76 14 62 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 62 Q34 60 38 62 M50 66 Q54 64 58 66 M68 66 Q72 64 76 66" />
      </g>
    </FoodDrawingFrame>
  );
}
