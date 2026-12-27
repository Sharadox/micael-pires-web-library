import { useId } from "react";
import type { FoodDrawingFrameProperties } from "@sharadox/micael-pires-web-library/food-drawing-frame/type";

/**
 * The frame of every food and recipe drawing: a 100 × 100 monochrome `svg` named by its title, drawn with round
 * strokes in `currentColor` (black on light styles, white on dark ones) and no fill unless a shape asks for one.
 *
 * @example
 * <FoodDrawingFrame title="Kiwi" className="picture">
 *   <circle cx="50" cy="50" r="30" />
 * </FoodDrawingFrame>
 */
export function FoodDrawingFrame({ className, title, children }: FoodDrawingFrameProperties) {
  const titleIdentifier = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      role="img"
      aria-labelledby={titleIdentifier}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title id={titleIdentifier}>{title}</title>
      {children}
    </svg>
  );
}
