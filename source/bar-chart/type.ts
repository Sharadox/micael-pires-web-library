/** One bar: its label under it, its value, the value in words shown on it, and an optional reference drawn behind. */
export type ChartBar = {
  key: string;
  label: string;
  value: number;
  valueText: string;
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
}
