import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * The Usual Bowl: an original drawing of a bowl of rice with tofu cubes, beans, vegetables and seeds.
 *
 * @example
 * <UsualBowlDrawing title="The Usual Bowl" className="picture" />
 */
export function UsualBowlDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="bowl" />
      <path d="M28 40 L38 40 L38 50 L28 50 Z M40 36 L50 36 L50 46 L40 46 Z" />
      <ellipse cx="60" cy="44" rx="4" ry="3" />
      <ellipse cx="68" cy="40" rx="4" ry="3" />
      <circle cx="52" cy="50" r="3" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M24 54 Q50 46 76 54" />
      </g>
    </FoodDrawingFrame>
  );
}
