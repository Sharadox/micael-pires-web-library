import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Post-Run Chocolate Smoothie: an original drawing of a tall glass of smoothie with a straw.
 *
 * @example
 * <PostRunSmoothieDrawing title="Post-Run Chocolate Smoothie" className="picture" />
 */
export function PostRunSmoothieDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="glass" />
      <path d="M54 30 L64 8 L72 8" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M34 44 Q50 40 66 44" />
      </g>
    </FoodDrawingFrame>
  );
}
