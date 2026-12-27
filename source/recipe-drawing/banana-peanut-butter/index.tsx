import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Banana with Peanut Butter and Sesame: an original drawing of a banana cut lengthwise, spread with peanut butter, beside a glass.
 *
 * @example
 * <BananaPeanutButterDrawing title="Banana with Peanut Butter and Sesame" className="picture" />
 */
export function BananaPeanutButterDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="plate" />
      <path d="M22 56 Q40 44 66 50 Q54 58 22 56 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M30 54 Q44 48 58 51" />
        <path d="M76 30 L88 30 L86 58 L78 58 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
