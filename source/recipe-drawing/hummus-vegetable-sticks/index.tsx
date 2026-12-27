import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Lemon Hummus with Pepper Sticks: an original drawing of a bowl of hummus with pepper sticks standing in it.
 *
 * @example
 * <HummusVegetableSticksDrawing title="Lemon Hummus with Pepper Sticks" className="picture" />
 */
export function HummusVegetableSticksDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="bowl" />
      <path d="M38 50 L30 20 M50 50 L50 18 M62 50 L70 22" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M28 58 Q50 50 72 58" />
      </g>
    </FoodDrawingFrame>
  );
}
