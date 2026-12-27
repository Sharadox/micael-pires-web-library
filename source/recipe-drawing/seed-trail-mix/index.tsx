import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Seed and Cacao Trail Mix with a Mandarin: an original drawing of a small box of seeds and chocolate pieces with a mandarin.
 *
 * @example
 * <SeedTrailMixDrawing title="Seed and Cacao Trail Mix with a Mandarin" className="picture" />
 */
export function SeedTrailMixDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="box" />
      <path d="M30 56 Q34 52 38 56 Q34 60 30 56 Z M44 60 Q48 56 52 60 Q48 64 44 60 Z" />
      <path d="M56 52 L62 52 L62 58 L56 58 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <circle cx="78" cy="28" r="10" />
        <path d="M78 18 L80 12" />
      </g>
    </FoodDrawingFrame>
  );
}
