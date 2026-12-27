import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Crispy Sesame Tofu with Rice: an original drawing of a bowl of rice with crisp tofu cubes and chopsticks.
 *
 * @example
 * <CrispySesameTofuDrawing title="Crispy Sesame Tofu with Rice" className="picture" />
 */
export function CrispySesameTofuDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="bowl" />
      <path d="M32 40 L42 40 L42 50 L32 50 Z M46 36 L56 36 L56 46 L46 46 Z M58 42 L68 42 L68 52 L58 52 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M60 30 L90 10 M66 32 L92 16" />
      </g>
    </FoodDrawingFrame>
  );
}
