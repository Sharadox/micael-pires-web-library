import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Ground Cumin: an original drawing of ridged cumin seeds beside a little heap.
 *
 * @example
 * <CuminDrawing title="Ground Cumin" className="picture" />
 */
export function CuminDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M24 24 Q34 30 30 44 Q20 38 24 24 Z" />
      <path d="M48 18 Q58 24 54 38 Q44 32 48 18 Z" />
      <path d="M70 28 Q80 34 76 48 Q66 42 70 28 Z" />
      <path d="M20 82 Q36 58 50 56 Q64 58 80 82 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M26 30 L28 40 M50 24 L52 34 M72 34 L74 44" />
        <path d="M34 74 L40 70 M50 68 L54 72 M62 74 L66 70" />
      </g>
    </FoodDrawingFrame>
  );
}
