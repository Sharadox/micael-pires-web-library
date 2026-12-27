import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Overnight Oats with Kiwi and Seeds: an original drawing of a jar of overnight oats topped with kiwi slices.
 *
 * @example
 * <OvernightOatsKiwiDrawing title="Overnight Oats with Kiwi and Seeds" className="picture" />
 */
export function OvernightOatsKiwiDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="jar" />
      <circle cx="40" cy="42" r="7" />
      <circle cx="60" cy="42" r="7" />
      <g fill="currentColor" stroke="none">
        <circle cx="40" cy="42" r="1.5" />
        <circle cx="60" cy="42" r="1.5" />
      </g>
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 60 Q50 54 70 60 M30 70 Q50 64 70 70" />
      </g>
    </FoodDrawingFrame>
  );
}
