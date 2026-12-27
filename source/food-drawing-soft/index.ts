import type { CSSProperties } from "react";

/**
 * The style of a drawing's far side and props: the page's `--middleground` color when it sets one (with
 * `--middleground-opacity: 1` beside it), otherwise the foreground at 45% opacity.
 *
 * @example
 * <g style={FOOD_DRAWING_SOFT}><circle cx="70" cy="72" r="11" /></g>
 */
export const FOOD_DRAWING_SOFT: CSSProperties = {
  color: "var(--middleground, currentColor)",
  opacity: "var(--middleground-opacity, 0.45)",
};
