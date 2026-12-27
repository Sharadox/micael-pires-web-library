import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Spaghetti: an original drawing of a bundle of dry spaghetti tied with a band.
 *
 * @example
 * <SpaghettiDrawing title="Spaghetti" className="picture" />
 */
export function SpaghettiDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M22 84 L74 16 M28 86 L80 18 M16 80 L68 12 M34 88 L84 22" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M40 46 L58 60 M37 50 L55 64" />
      </g>
    </FoodDrawingFrame>
  );
}
