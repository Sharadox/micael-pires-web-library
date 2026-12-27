import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Spaghetti with Textured Soy Bolognese: an original drawing of a plate of spaghetti with sauce and a fork.
 *
 * @example
 * <SpaghettiSoyBologneseDrawing title="Spaghetti with Textured Soy Bolognese" className="picture" />
 */
export function SpaghettiSoyBologneseDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="plate" />
      <path d="M30 54 Q40 44 50 54 Q60 64 70 54 M32 50 Q42 40 52 50 Q62 60 70 50" />
      <path d="M44 46 Q50 40 58 46 Q52 52 44 46 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M80 20 L66 50 M76 18 L74 24 M82 20 L80 26 M86 22 L82 28" />
      </g>
    </FoodDrawingFrame>
  );
}
