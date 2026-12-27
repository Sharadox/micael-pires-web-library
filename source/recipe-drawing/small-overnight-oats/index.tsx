import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Small Overnight Oats: an original drawing of a small jar of oats with banana slices.
 *
 * @example
 * <SmallOvernightOatsDrawing title="Small Overnight Oats" className="picture" />
 */
export function SmallOvernightOatsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="jar" />
      <circle cx="42" cy="44" r="5" />
      <circle cx="56" cy="42" r="5" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 60 Q50 54 70 60 M30 70 Q50 64 70 70" />
      </g>
    </FoodDrawingFrame>
  );
}
