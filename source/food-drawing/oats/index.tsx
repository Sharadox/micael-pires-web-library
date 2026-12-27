import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Thick Whole-Grain Oats: an original drawing of a heap of thick rolled oat flakes.
 *
 * @example
 * <OatsDrawing title="Thick Whole-Grain Oats" className="picture" />
 */
export function OatsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <ellipse cx="32" cy="64" rx="12" ry="8" transform="rotate(-20 32 64)" />
      <ellipse cx="56" cy="70" rx="12" ry="8" transform="rotate(15 56 70)" />
      <ellipse cx="74" cy="56" rx="12" ry="8" transform="rotate(-35 74 56)" />
      <ellipse cx="46" cy="44" rx="12" ry="8" transform="rotate(10 46 44)" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M50 14 L50 32 M50 20 L44 16 M50 24 L56 20 M50 28 L44 24" />
      </g>
    </FoodDrawingFrame>
  );
}
