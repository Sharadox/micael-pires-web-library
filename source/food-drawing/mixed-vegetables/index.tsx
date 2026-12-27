import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Frozen Mixed Vegetables: an original drawing of green beans, carrot rounds and a small broccoli floret.
 *
 * @example
 * <MixedVegetablesDrawing title="Frozen Mixed Vegetables" className="picture" />
 */
export function MixedVegetablesDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 30 Q40 22 70 34 Q72 38 68 40 Q40 30 16 36 Q12 34 14 30 Z" />
      <path d="M18 50 Q44 42 74 54 Q76 58 72 60 Q44 50 20 56 Q16 54 18 50 Z" />
      <circle cx="30" cy="76" r="9" />
      <circle cx="54" cy="78" r="8" />
      <path d="M76 82 L76 72 M70 72 Q66 64 74 62 Q78 56 84 62 Q90 66 84 72 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <circle cx="30" cy="76" r="3" />
        <circle cx="54" cy="78" r="2.5" />
        <path d="M30 32 L32 31 M44 30 L46 30 M34 51 L36 50 M48 50 L50 50" />
      </g>
    </FoodDrawingFrame>
  );
}
