import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Roasted Sweet Potato and Black Bean Bowl: an original drawing of a bowl of sweet potato cubes, beans and a drizzle of sauce.
 *
 * @example
 * <BlackBeanSweetPotatoBowlDrawing title="Roasted Sweet Potato and Black Bean Bowl" className="picture" />
 */
export function BlackBeanSweetPotatoBowlDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="bowl" />
      <path d="M30 42 L40 40 L42 50 L32 52 Z M58 40 L68 42 L66 52 L56 50 Z" />
      <g fill="currentColor" stroke="none">
        <ellipse cx="48" cy="46" rx="3.5" ry="2.4" />
        <ellipse cx="52" cy="52" rx="3.5" ry="2.4" />
      </g>
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M26 50 Q36 44 46 50 Q56 56 74 46" />
      </g>
    </FoodDrawingFrame>
  );
}
