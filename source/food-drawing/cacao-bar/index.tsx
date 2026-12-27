import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * 100% Cacao Bar: an original drawing of a bar of pure chocolate with a square broken off.
 *
 * @example
 * <CacaoBarDrawing title="100% Cacao Bar" className="picture" />
 */
export function CacaoBarDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M18 22 L82 22 L82 78 L62 78 L62 64 L48 64 L48 78 L18 78 Z" />
      <path d="M18 50 L82 50 M40 22 L40 78 M61 22 L61 64" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M66 84 L80 84 L80 96 L66 96 Z" />
      </g>
    </FoodDrawingFrame>
  );
}
