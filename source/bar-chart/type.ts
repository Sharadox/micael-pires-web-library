/** One bar: its label under it, its value, the value in words shown on it, and an optional reference drawn behind. */
export type ChartBar = {
  key: string;
  label: string;
  value: number;
  valueText: string;
  /** The value in the hidden table, when the one on the bar is shortened ("€10,756.00" for "€10.8K"). */
  tableText?: string;
  /** A value drawn as an outline behind the bar (what was planned, for example). */
  reference?: number;
};

export interface BarChartProperties {
  /** The chart's name, for assistive technology and the hidden table's caption. */
  label: string;
  bars: readonly ChartBar[];
  /** The column titles of the hidden table: the bar label's, the value's and the reference's. */
  columns: readonly [string, string, string?];
  /** The text shown when there are no bars. */
  empty: string;
  /**
   * `vertical` (the default): bars side by side, each label under its bar, every slot as wide as the longest label.
   * `horizontal`: one row per bar, its label on the left, the bar, and its value at the end; best for named categories.
   */
  orientation?: "vertical" | "horizontal";
}
