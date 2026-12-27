import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Smoky Textured Soy and Rice Bowl: an original drawing of a bowl of rice under browned soy and vegetables.
 *
 * @example
 * <TexturedSoyRiceBowlDrawing title="Smoky Textured Soy and Rice Bowl" className="picture" />
 */
export function TexturedSoyRiceBowlDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="bowl" />
      <path d="M30 46 Q34 40 40 44 Q44 40 48 46 Q42 50 36 50 Q30 50 30 46 Z" />
      <path d="M54 44 Q58 38 64 42 Q70 40 70 46 Q64 50 58 50 Q54 48 54 44 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M24 54 Q50 46 76 54" />
      </g>
    </FoodDrawingFrame>
  );
}
