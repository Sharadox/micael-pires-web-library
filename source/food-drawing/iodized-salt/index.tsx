import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Iodized Salt: an original drawing of a salt shaker.
 *
 * @example
 * <IodizedSaltDrawing title="Iodized Salt" className="picture" />
 */
export function IodizedSaltDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M32 40 Q32 26 50 24 Q68 26 68 40 L72 86 L28 86 Z" />
      <path d="M32 40 L68 40" />
      <g fill="currentColor" stroke="none">
        <circle cx="44" cy="32" r="1.8" />
        <circle cx="50" cy="30" r="1.8" />
        <circle cx="56" cy="32" r="1.8" />
      </g>
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 64 L70 64" />
        <path d="M44 12 L44 16 M56 10 L56 14 M50 6 L50 10" />
      </g>
    </FoodDrawingFrame>
  );
}
