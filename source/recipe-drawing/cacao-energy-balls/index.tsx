import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Cacao Energy Balls: an original drawing of a box of round cacao energy balls.
 *
 * @example
 * <CacaoEnergyBallsDrawing title="Cacao Energy Balls" className="picture" />
 */
export function CacaoEnergyBallsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="box" />
      <circle cx="32" cy="58" r="9" />
      <circle cx="50" cy="58" r="9" />
      <circle cx="68" cy="58" r="9" />
      <g style={FOOD_DRAWING_SOFT} fill="currentColor" stroke="none">
        <circle cx="30" cy="55" r="1.2" />
        <circle cx="35" cy="60" r="1.2" />
        <circle cx="48" cy="54" r="1.2" />
        <circle cx="53" cy="61" r="1.2" />
        <circle cx="66" cy="55" r="1.2" />
        <circle cx="71" cy="60" r="1.2" />
      </g>
    </FoodDrawingFrame>
  );
}
