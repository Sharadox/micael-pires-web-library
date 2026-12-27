import { FOOD_DRAWING_SOFT } from "@sharadox/micael-pires-web-library/food-drawing-soft";
import type {
  RecipeDrawingVesselKind,
  RecipeDrawingVesselProperties,
} from "@sharadox/micael-pires-web-library/recipe-drawing-vessel/type";

/** The outline of each dish (front lines) and its far side (soft lines), in the 100 × 100 drawing grid. */
const VESSELS: Readonly<Record<RecipeDrawingVesselKind, { front: string; far: string }>> = {
  bowl: { front: "M14 52 L86 52 Q84 82 50 84 Q16 82 14 52 Z M38 84 L36 90 L64 90 L62 84", far: "M20 52 Q50 44 80 52" },
  plate: {
    front: "M10 56 Q10 40 50 40 Q90 40 90 56 Q90 72 50 72 Q10 72 10 56 Z",
    far: "M22 56 Q22 46 50 46 Q78 46 78 56 Q78 66 50 66 Q22 66 22 56 Z",
  },
  jar: { front: "M28 32 L72 32 L72 86 Q72 90 68 90 L32 90 Q28 90 28 86 Z", far: "M30 24 L70 24 L70 32 L30 32 Z" },
  glass: { front: "M30 30 L70 30 L64 90 L36 90 Z", far: "M32 40 L68 40" },
  box: { front: "M18 44 L82 44 L82 72 Q82 76 78 76 L22 76 Q18 76 18 72 Z", far: "M16 36 L84 36 L84 40 L16 40 Z" },
  tray: { front: "M12 66 L88 66 L84 74 L16 74 Z", far: "M8 66 L12 66 M88 66 L92 66" },
  pot: {
    front: "M22 32 L78 32 L76 80 Q76 86 70 86 L30 86 Q24 86 24 80 Z M22 40 L14 40 M78 40 L86 40",
    far: "M24 32 Q50 40 76 32",
  },
};

/**
 * The dish of a recipe drawing (a bowl, a plate, a jar…), drawn inside a `FoodDrawingFrame` under the food.
 *
 * @example
 * <FoodDrawingFrame title="The Usual Bowl">
 *   <RecipeDrawingVessel kind="bowl" />
 * </FoodDrawingFrame>
 */
export function RecipeDrawingVessel({ kind }: RecipeDrawingVesselProperties) {
  const vessel = VESSELS[kind];
  return (
    <g>
      <path d={vessel.front} />
      <g style={FOOD_DRAWING_SOFT}>
        <path d={vessel.far} />
      </g>
    </g>
  );
}
