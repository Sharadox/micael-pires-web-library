import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Extra-Virgin Olive Oil: an original drawing of an olive oil bottle and an olive.
 *
 * @example
 * <OliveOilDrawing title="Extra-Virgin Olive Oil" className="picture" />
 */
export function OliveOilDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M44 10 L56 10 L56 26 Q66 32 66 44 L66 88 L34 88 L34 44 Q34 32 44 26 Z" />
      <path d="M34 58 L66 58" />
      <path d="M44 72 Q50 66 56 72 Q50 78 44 72 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <ellipse cx="80" cy="76" rx="7" ry="10" transform="rotate(-20 80 76)" />
        <path d="M82 66 Q86 58 92 56" />
      </g>
    </FoodDrawingFrame>
  );
}
