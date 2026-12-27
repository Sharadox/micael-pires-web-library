import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Canned Chickpeas: an original drawing of round chickpeas with their little beak.
 *
 * @example
 * <ChickpeasDrawing title="Canned Chickpeas" className="picture" />
 */
export function ChickpeasDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M30 26 Q44 22 46 36 Q46 50 32 50 Q18 50 18 38 Q18 30 26 28 L28 22 Z" />
      <path d="M64 36 Q78 32 80 46 Q80 60 66 60 Q52 60 52 48 Q52 40 60 38 L62 32 Z" />
      <path d="M40 62 Q54 58 56 72 Q56 86 42 86 Q28 86 28 74 Q28 66 36 64 L38 58 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M24 40 Q32 44 40 40 M58 50 Q66 54 74 50 M34 76 Q42 80 50 76" />
      </g>
    </FoodDrawingFrame>
  );
}
