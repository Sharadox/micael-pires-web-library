import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * 100% Cacao Powder: an original drawing of a spoon heaped with cacao powder.
 *
 * @example
 * <CacaoPowderDrawing title="100% Cacao Powder" className="picture" />
 */
export function CacaoPowderDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M86 82 L58 60" />
      <ellipse cx="40" cy="46" rx="24" ry="14" transform="rotate(30 40 46)" />
      <path d="M22 40 Q34 24 54 38" />
      <g style={FOOD_DRAWING_SOFT} fill="currentColor" stroke="none">
        <circle cx="24" cy="72" r="1.8" />
        <circle cx="32" cy="78" r="1.8" />
        <circle cx="18" cy="82" r="1.8" />
        <circle cx="40" cy="84" r="1.8" />
      </g>
    </FoodDrawingFrame>
  );
}
