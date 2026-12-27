/** One point of a line: its label (a date), its value and the value in words. */
export type ChartPoint = {
  key: string;
  label: string;
  value: number;
  valueText: string;
};

export interface LineChartProperties {
  /** The chart's name, for assistive technology and the hidden table's caption. */
  label: string;
  points: readonly ChartPoint[];
  /** The column titles of the hidden table: the point label's and the value's. */
  columns: readonly [string, string];
  /** The text shown when there are no points. */
  empty: string;
}
