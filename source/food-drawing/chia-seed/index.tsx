import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Chia Seeds: an original drawing of a spoonful of tiny chia seeds.
 *
 * @example
 * <ChiaSeedDrawing title="Chia Seeds" className="picture" />
 */
export function ChiaSeedDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 84 L42 58" />
      <ellipse cx="60" cy="42" rx="24" ry="16" transform="rotate(-40 60 42)" />
      <g fill="currentColor" stroke="none">
        <circle cx="54" cy="44" r="2" />
        <circle cx="60" cy="38" r="2" />
        <circle cx="66" cy="32" r="2" />
        <circle cx="62" cy="46" r="2" />
        <circle cx="68" cy="40" r="2" />
        <circle cx="56" cy="52" r="2" />
      </g>
      <g style={FOOD_DRAWING_SOFT} fill="currentColor" stroke="none">
        <circle cx="30" cy="40" r="1.6" />
        <circle cx="80" cy="66" r="1.6" />
        <circle cx="72" cy="78" r="1.6" />
      </g>
    </FoodDrawingFrame>
  );
}
