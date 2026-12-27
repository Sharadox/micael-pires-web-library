import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Sunflower Seeds: an original drawing of striped sunflower kernels.
 *
 * @example
 * <SunflowerSeedDrawing title="Sunflower Seeds" className="picture" />
 */
export function SunflowerSeedDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M24 30 Q36 20 44 34 Q36 46 24 30 Z" />
      <path d="M54 24 Q68 18 72 34 Q60 42 54 24 Z" />
      <path d="M40 58 Q54 50 60 66 Q48 76 40 58 Z" />
      <path d="M66 54 Q80 50 82 66 Q70 72 66 54 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M28 31 L40 34 M58 26 L68 32 M44 60 L56 65 M70 57 L79 64" />
      </g>
    </FoodDrawingFrame>
  );
}
