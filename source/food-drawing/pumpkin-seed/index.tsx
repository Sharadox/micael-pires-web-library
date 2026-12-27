import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Pumpkin Seeds: an original drawing of flat green pumpkin seeds.
 *
 * @example
 * <PumpkinSeedDrawing title="Pumpkin Seeds" className="picture" />
 */
export function PumpkinSeedDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M26 20 Q42 30 40 48 Q30 54 22 44 Q16 30 26 20 Z" />
      <path d="M62 30 Q80 38 78 56 Q68 62 60 52 Q54 40 62 30 Z" />
      <path d="M36 60 Q54 66 54 84 Q44 90 36 80 Q30 70 36 60 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M27 26 Q37 34 35 45 M63 36 Q74 43 73 53 M38 66 Q49 71 49 81" />
      </g>
    </FoodDrawingFrame>
  );
}
