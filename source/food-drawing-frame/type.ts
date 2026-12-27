import type { ReactNode } from "react";

/** The properties of every food and recipe drawing. */
export type FoodDrawingProperties = {
  /** Classes for the `svg` (its size and color come from the page: the drawing uses `currentColor`). */
  className?: string;
  /** The drawing's accessible name, in the reader's language (usually the food's or recipe's title). */
  title: string;
};

/** The properties of the frame every drawing draws in. */
export type FoodDrawingFrameProperties = FoodDrawingProperties & { children: ReactNode };
