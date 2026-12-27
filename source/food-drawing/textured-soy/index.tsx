import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";

/**
 * Textured Soy: an original drawing of a heap of textured soy chunks.
 *
 * @example
 * <TexturedSoyDrawing title="Textured Soy" className="picture" />
 */
export function TexturedSoyDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M16 74 Q14 64 24 62 Q30 54 38 60 Q44 66 38 74 Q28 80 16 74 Z" />
      <path d="M44 76 Q40 66 50 62 Q60 60 62 70 Q62 80 52 80 Q46 80 44 76 Z" />
      <path d="M66 74 Q64 64 74 62 Q84 62 84 72 Q82 80 74 80 Q68 80 66 74 Z" />
      <path d="M30 52 Q30 42 40 40 Q50 40 50 48 Q50 56 40 56 Q32 56 30 52 Z" />
      <path d="M54 50 Q54 40 64 38 Q74 40 72 50 Q70 58 62 56 Q56 56 54 50 Z" />
      <g style={FOOD_DRAWING_SOFT}>
        <path d="M24 68 L28 70 M52 70 L56 72 M74 70 L78 68 M38 47 L42 49 M62 46 L66 48" />
      </g>
    </FoodDrawingFrame>
  );
}
