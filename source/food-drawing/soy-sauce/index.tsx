import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Soy Sauce or Tamari: an original drawing of a soy sauce bottle with a drop.
 *
 * @example
 * <SoySauceDrawing title="Soy Sauce or Tamari" className="picture" />
 */
export function SoySauceDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M42 12 L58 12 L58 24 Q72 34 72 50 L72 88 L28 88 L28 50 Q28 34 42 24 Z" />
      <path d="M28 56 L72 56 M28 76 L72 76" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M84 60 Q90 70 84 76 Q78 70 84 60 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
