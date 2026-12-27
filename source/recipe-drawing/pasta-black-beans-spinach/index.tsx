import { FoodDrawingFrame } from "@sharadox/micael-pires-web-library/food-drawing-frame";
import type { FoodDrawingProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";
import { RecipeDrawingVessel } from "@sharadox/micael-pires-web-library/recipe-drawing-vessel";

/**
 * Fusilli with Black Beans and Spinach: an original drawing of a plate of spiral pasta with beans.
 *
 * @example
 * <PastaBlackBeansSpinachDrawing title="Fusilli with Black Beans and Spinach" className="picture" />
 */
export function PastaBlackBeansSpinachDrawing({ className, title }: FoodDrawingProperties) {
  return (
    <FoodDrawingFrame className={className} title={title}>
      <RecipeDrawingVessel kind="plate" />
      <path d="M32 52 Q36 44 40 52 Q44 44 48 52 M54 50 Q58 42 62 50 Q66 42 70 50" />
      <g fill="currentColor" stroke="none">
        <ellipse cx="44" cy="58" rx="3.5" ry="2.4" />
        <ellipse cx="60" cy="58" rx="3.5" ry="2.4" />
      </g>
    </FoodDrawingFrame>
  );
}
