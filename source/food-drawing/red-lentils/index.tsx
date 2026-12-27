import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Red Lentils: an original drawing of a small heap of split red lentils.
 *
 * @example
 * <RedLentilsDrawing title="Red Lentils" className="picture" />
 */
export function RedLentilsDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 80 Q30 46 50 44 Q70 46 86 80 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <circle cx="38" cy="64" r="4" />
        <circle cx="50" cy="56" r="4" />
        <circle cx="62" cy="64" r="4" />
        <circle cx="30" cy="74" r="4" />
        <circle cx="50" cy="72" r="4" />
        <circle cx="70" cy="74" r="4" />
      </g>
      <circle cx="24" cy="28" r="5" />
      <circle cx="76" cy="30" r="5" />
    </FoodDrawingFrame>
  );
}
