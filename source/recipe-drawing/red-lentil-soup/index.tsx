import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Red Lentil and Vegetable Soup: an original drawing of a pot of soup with steam rising.
 *
 * @example
 * <RedLentilSoupDrawing title="Red Lentil and Vegetable Soup" className="picture" />
 */
export function RedLentilSoupDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="pot" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M38 30 Q34 24 38 18 Q42 12 38 6 M52 30 Q48 24 52 18 Q56 12 52 6 M66 30 Q62 24 66 18 Q70 12 66 6" />
      </g>
    </FoodDrawingFrame>
  );
}
