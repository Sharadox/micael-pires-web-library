import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Dried Oregano: an original drawing of a sprig of oregano.
 *
 * @example
 * <OreganoDrawing title="Dried Oregano" className="picture" />
 */
export function OreganoDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M50 90 Q48 50 52 12" />
      <path d="M50 70 Q34 70 30 60 Q40 56 50 64 M50 70 Q66 70 70 60 Q60 56 50 64" />
      <path d="M50 46 Q36 46 32 36 Q42 32 50 40 M51 46 Q64 46 68 36 Q58 32 51 40" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M52 24 Q42 22 42 14 Q50 14 52 20 M52 24 Q62 22 62 14 Q54 14 52 20" />
      </g>
    </FoodDrawingFrame>
  );
}
