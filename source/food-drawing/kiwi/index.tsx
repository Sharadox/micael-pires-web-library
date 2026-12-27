import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Kiwi: an original drawing of a kiwi cut in half.
 *
 * @example
 * <KiwiDrawing title="Kiwi" className="picture" />
 */
export function KiwiDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <circle cx="50" cy="50" r="34" />
      <circle cx="50" cy="50" r="26" />
      <ellipse cx="50" cy="50" rx="7" ry="10" />
      <g fill="currentColor" stroke="none">
        <circle cx="50" cy="30" r="1.8" />
        <circle cx="64" cy="36" r="1.8" />
        <circle cx="70" cy="50" r="1.8" />
        <circle cx="64" cy="64" r="1.8" />
        <circle cx="50" cy="70" r="1.8" />
        <circle cx="36" cy="64" r="1.8" />
        <circle cx="30" cy="50" r="1.8" />
        <circle cx="36" cy="36" r="1.8" />
      </g>
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M50 40 L50 33 M57 43 L62 38 M60 50 L67 50 M57 57 L62 62 M50 60 L50 67 M43 57 L38 62 M40 50 L33 50 M43 43 L38 38" />
      </g>
    </FoodDrawingFrame>
  );
}
