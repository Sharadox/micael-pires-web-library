import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Firm Tofu: an original drawing of a block of tofu cut into cubes.
 *
 * @example
 * <FirmTofuDrawing title="Firm Tofu" className="picture" />
 */
export function FirmTofuDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M18 40 L50 27 L82 40 L82 70 L50 83 L18 70 Z" />
      <path d="M18 40 L50 53 L82 40 M50 53 L50 83" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M34 46.5 L34 76.5 M66 46.5 L66 76.5 M34 33.5 L66 46.5 M66 33.5 L34 46.5" />
      </g>
    </FoodDrawingFrame>
  );
}
