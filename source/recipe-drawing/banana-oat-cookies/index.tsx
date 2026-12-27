import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Banana Oat Cookies: an original drawing of a baking tray of round oat cookies.
 *
 * @example
 * <BananaOatCookiesDrawing title="Banana Oat Cookies" className="picture" />
 */
export function BananaOatCookiesDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="tray" />
      <circle cx="30" cy="56" r="8" />
      <circle cx="50" cy="56" r="8" />
      <circle cx="70" cy="56" r="8" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M27 54 L29 55 M48 58 L51 57 M68 54 L70 56" />
      </g>
    </FoodDrawingFrame>
  );
}
