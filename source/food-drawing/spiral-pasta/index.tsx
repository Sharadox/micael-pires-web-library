import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Spiral Pasta (Fusilli): an original drawing of two pieces of spiral fusilli pasta.
 *
 * @example
 * <SpiralPastaDrawing title="Spiral Pasta (Fusilli)" className="picture" />
 */
export function SpiralPastaDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M22 22 Q34 22 30 32 Q26 42 38 42 Q50 42 46 52 Q42 62 54 62 Q66 62 62 72 Q58 80 66 80" />
      <path d="M30 18 Q42 18 38 28 Q34 38 46 38 Q58 38 54 48 Q50 58 62 58 Q74 58 70 68 Q66 76 74 78" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 32 L38 28 M46 52 L54 48 M62 72 L70 68" />
      </g>
    </FoodDrawingFrame>
  );
}
