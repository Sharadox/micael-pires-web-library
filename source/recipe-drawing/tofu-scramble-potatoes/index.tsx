import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Tofu Scramble with Spinach and Crispy Potatoes: an original drawing of a plate of scrambled tofu with potato chunks.
 *
 * @example
 * <TofuScramblePotatoesDrawing title="Tofu Scramble with Spinach and Crispy Potatoes" className="picture" />
 */
export function TofuScramblePotatoesDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="plate" />
      <path d="M30 52 Q36 44 44 50 Q50 44 54 52 Q48 58 40 56 Q32 58 30 52 Z" />
      <path d="M58 46 L68 44 L70 54 L60 56 Z M62 58 L72 56 L74 64 L64 66 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M34 62 Q40 58 46 62" />
      </g>
    </FoodDrawingFrame>
  );
}
