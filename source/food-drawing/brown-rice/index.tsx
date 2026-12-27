import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";

/**
 * Whole (Brown) Rice: an original drawing of a bowl of whole brown rice with plump grains.
 *
 * @example
 * <BrownRiceDrawing title="Whole (Brown) Rice" className="picture" />
 */
export function BrownRiceDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <path d="M14 54 L86 54 Q84 82 50 84 Q16 82 14 54 Z" />
      <path d="M20 54 Q24 32 50 30 Q76 32 80 54" />
      <g fill="currentColor" stroke="none">
        <ellipse cx="36" cy="44" rx="3.5" ry="1.8" transform="rotate(-20 36 44)" />
        <ellipse cx="50" cy="38" rx="3.5" ry="1.8" />
        <ellipse cx="64" cy="44" rx="3.5" ry="1.8" transform="rotate(20 64 44)" />
        <ellipse cx="44" cy="49" rx="3.5" ry="1.8" transform="rotate(10 44 49)" />
        <ellipse cx="58" cy="50" rx="3.5" ry="1.8" transform="rotate(-10 58 50)" />
      </g>
    </FoodDrawingFrame>
  );
}
