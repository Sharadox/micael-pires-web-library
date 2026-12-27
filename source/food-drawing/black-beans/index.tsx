import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Canned Black Beans: an original drawing of an open can with black beans in front of it.
 *
 * @example
 * <BlackBeansDrawing title="Canned Black Beans" className="picture" />
 */
export function BlackBeansDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M28 24 L28 66 Q50 74 72 66 L72 24" />
      <ellipse cx="50" cy="24" rx="22" ry="7" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M28 44 Q50 52 72 44" />
      </g>
      <g fill="currentColor" stroke="none">
        <ellipse cx="30" cy="80" rx="10" ry="6.5" transform="rotate(-15 30 80)" />
        <ellipse cx="52" cy="84" rx="10" ry="6.5" transform="rotate(10 52 84)" />
        <ellipse cx="74" cy="78" rx="10" ry="6.5" transform="rotate(-30 74 78)" />
      </g>
    </FoodDrawingFrame>
  );
}
