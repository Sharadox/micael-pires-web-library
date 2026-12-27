import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Banana and a Spoon of Peanut Butter: an original drawing of a banana beside a spoon of peanut butter on a plate.
 *
 * @example
 * <BananaBeforeTrainingDrawing title="Banana and a Spoon of Peanut Butter" className="picture" />
 */
export function BananaBeforeTrainingDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="plate" />
      <path d="M26 58 Q30 40 50 38 Q64 38 72 44 Q58 46 50 50 Q40 56 36 64 Z" />
      <ellipse cx="68" cy="62" rx="8" ry="4" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M76 62 L88 56" />
      </g>
    </FoodDrawingFrame>
  );
}
