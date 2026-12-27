import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Nutritional Yeast Flakes: an original drawing of a jar of golden yeast flakes.
 *
 * @example
 * <NutritionalYeastDrawing title="Nutritional Yeast Flakes" className="picture" />
 */
export function NutritionalYeastDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M28 32 L72 32 L72 86 L28 86 Z" />
      <path d="M26 22 L74 22 L74 32 L26 32 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M36 50 L44 46 L46 54 Z M54 60 L62 56 L64 64 Z M38 70 L46 68 L44 76 Z M56 42 L64 44 L58 48 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
