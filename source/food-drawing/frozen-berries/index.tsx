import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Frozen Berries: an original drawing of a strawberry with a small snowflake.
 *
 * @example
 * <FrozenBerriesDrawing title="Frozen Berries" className="picture" />
 */
export function FrozenBerriesDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M50 30 Q78 28 72 56 Q64 80 50 86 Q36 80 28 56 Q22 28 50 30 Z" />
      <path d="M38 26 L50 32 L62 26 M50 32 L50 18" />
      <g fill="currentColor" stroke="none">
        <circle cx="42" cy="48" r="1.6" />
        <circle cx="58" cy="48" r="1.6" />
        <circle cx="50" cy="60" r="1.6" />
        <circle cx="40" cy="64" r="1.6" />
        <circle cx="60" cy="64" r="1.6" />
        <circle cx="50" cy="74" r="1.6" />
      </g>
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M82 14 L82 30 M75 18 L89 26 M75 26 L89 18" />
      </g>
    </FoodDrawingFrame>
  );
}
