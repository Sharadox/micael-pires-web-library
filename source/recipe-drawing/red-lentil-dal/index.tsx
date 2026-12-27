import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Red Lentil and Spinach Dal: an original drawing of a bowl of dal with a spoon.
 *
 * @example
 * <RedLentilDalDrawing title="Red Lentil and Spinach Dal" className="picture" />
 */
export function RedLentilDalDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="bowl" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M24 54 Q50 46 76 54" />
      </g>
      <path d="M62 50 L84 20" />
      <ellipse cx="86" cy="16" rx="5" ry="3" transform="rotate(-50 86 16)" />
    </FoodDrawingFrame>
  );
}
