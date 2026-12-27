import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Lemon: an original drawing of a lemon and a lemon slice.
 *
 * @example
 * <LemonDrawing title="Lemon" className="picture" />
 */
export function LemonDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 44 Q16 26 40 24 Q60 24 64 44 Q62 62 40 64 Q16 62 14 44 Z" />
      <path d="M10 44 L14 44 M64 44 L68 44" />
      <circle cx="70" cy="72" r="16" />
      <g style={FOOD_DRAWING_SOFT}>
        <circle cx="70" cy="72" r="11" />
        <path d="M70 61 L70 83 M59 72 L81 72 M62 64 L78 80 M78 64 L62 80" />
      </g>
    </FoodDrawingFrame>
  );
}
