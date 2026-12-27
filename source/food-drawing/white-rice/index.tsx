import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * White Rice: an original drawing of a bowl heaped with white rice.
 *
 * @example
 * <WhiteRiceDrawing title="White Rice" className="picture" />
 */
export function WhiteRiceDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 54 L86 54 Q84 82 50 84 Q16 82 14 54 Z" />
      <path d="M20 54 Q24 32 50 30 Q76 32 80 54" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M34 44 L38 42 M48 38 L52 38 M62 43 L66 45 M40 50 L44 49 M56 50 L60 50 M28 51 L31 49 M70 50 L73 52" />
      </g>
    </FoodDrawingFrame>
  );
}
