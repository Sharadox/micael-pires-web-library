import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Oat and Seed Bars with Cacao: an original drawing of a tray of seed bars cut in squares.
 *
 * @example
 * <OatSeedBarsDrawing title="Oat and Seed Bars with Cacao" className="picture" />
 */
export function OatSeedBarsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="tray" />
      <path d="M26 48 L74 48 L74 64 L26 64 Z M42 48 L42 64 M58 48 L58 64" />
      <g style={FOOD_DRAWING_SOFT} fill="currentColor" stroke="none">
        <circle cx="32" cy="54" r="1.4" />
        <circle cx="50" cy="58" r="1.4" />
        <circle cx="66" cy="54" r="1.4" />
      </g>
    </FoodDrawingFrame>
  );
}
