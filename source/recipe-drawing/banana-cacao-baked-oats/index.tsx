import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Banana and Cacao Baked Oats: an original drawing of a baking dish of chocolate baked oats with berries.
 *
 * @example
 * <BananaCacaoBakedOatsDrawing title="Banana and Cacao Baked Oats" className="picture" />
 */
export function BananaCacaoBakedOatsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="tray" />
      <circle cx="34" cy="56" r="4" />
      <circle cx="52" cy="54" r="4" />
      <circle cx="68" cy="58" r="4" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M42 60 Q44 56 46 60 M60 62 Q62 58 64 62" />
      </g>
    </FoodDrawingFrame>
  );
}
