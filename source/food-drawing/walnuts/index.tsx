import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Walnuts: an original drawing of a walnut half and a whole walnut.
 *
 * @example
 * <WalnutsDrawing title="Walnuts" className="picture" />
 */
export function WalnutsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M18 54 Q18 30 40 28 Q60 30 60 54 Q60 76 40 78 Q18 76 18 54 Z" />
      <path d="M39 30 Q34 42 40 52 Q46 62 40 76" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M26 46 Q30 42 34 46 M46 46 Q50 42 54 46 M26 62 Q30 58 34 62 M46 62 Q50 58 54 62" />
        <circle cx="74" cy="66" r="14" />
        <path d="M74 52 L74 80" />
      </g>
    </FoodDrawingFrame>
  );
}
