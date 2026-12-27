import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Smoky Chickpea and Potato Stew: an original drawing of a pot of chickpea and potato stew.
 *
 * @example
 * <ChickpeaPotatoStewDrawing title="Smoky Chickpea and Potato Stew" className="picture" />
 */
export function ChickpeaPotatoStewDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="pot" />
      <circle cx="40" cy="36" r="4" />
      <circle cx="52" cy="34" r="4" />
      <path d="M58 30 L66 30 L66 38 L58 38 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M42 24 Q38 18 42 12 M56 24 Q52 18 56 12" />
      </g>
    </FoodDrawingFrame>
  );
}
