import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Fortified Soy Drink: an original drawing of a carton of soy drink beside a soybean pod.
 *
 * @example
 * <SoyDrinkDrawing title="Fortified Soy Drink" className="picture" />
 */
export function SoyDrinkDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M26 30 L44 18 L62 30 L62 88 L26 88 Z" />
      <path d="M26 30 L62 30 M48 14 L48 22" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M70 84 Q66 60 78 40 Q86 44 82 60 Q80 76 70 84 Z" />
        <circle cx="78" cy="50" r="2.5" />
        <circle cx="76" cy="62" r="2.5" />
        <circle cx="74" cy="74" r="2.5" />
      </g>
      <path d="M34 50 Q44 42 54 50 Q44 58 34 50 Z" />
    </FoodDrawingFrame>
  );
}
