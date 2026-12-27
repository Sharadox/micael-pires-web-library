import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Chocolate Overnight Oats: an original drawing of a jar of chocolate oats with banana slices on top.
 *
 * @example
 * <ChocolateOvernightOatsDrawing title="Chocolate Overnight Oats" className="picture" />
 */
export function ChocolateOvernightOatsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="jar" />
      <circle cx="42" cy="42" r="6" />
      <circle cx="58" cy="42" r="6" />
      <g fill="currentColor" stroke="none" style={FOOD_DRAWING_SOFT}>
        <path d="M30 52 L70 52 L70 84 L30 84 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
