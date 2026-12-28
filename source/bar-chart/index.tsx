import type { BarChartProperties } from "@sharadox/micael-pires-web-library/bar-chart/type";
import styles from "./index.module.scss";

const BAR = 28;
const GAP = 14;
const HEIGHT = 120;
const TOP = 18;
const BOTTOM = 22;

/**
 * A bar chart in the text's own color (so light and dark alike), each bar with its value written on top and its label
 * under it, an optional dashed reference behind each bar, and the same numbers in a table for screen readers.
 *
 * @example
 * <BarChart label="Sessions per Week" columns={["Week", "Done", "Planned"]} empty="No data yet."
 *   bars={[{ key: "2027-W01", label: "W01", value: 5, valueText: "5", reference: 6 }]} />
 */
export function BarChart({ label, bars, columns, empty }: BarChartProperties) {
  if (bars.length === 0) return <p className={styles.empty}>{empty}</p>;
  const maximum = Math.max(...bars.map((bar) => Math.max(bar.value, bar.reference ?? 0)), 1e-9);
  const width = bars.length * (BAR + GAP) + GAP;
  const height = (value: number) => (value / maximum) * HEIGHT;
  return (
    <figure className={styles.chart}>
      <svg
        viewBox={`0 0 ${width} ${TOP + HEIGHT + BOTTOM}`}
        aria-hidden="true"
        style={{ maxWidth: `${Math.round(width * 1.6)}px` }}
      >
        <line className={styles.axis} x1={0} x2={width} y1={TOP + HEIGHT} y2={TOP + HEIGHT} />
        {bars.map((bar, index) => {
          const x = GAP + index * (BAR + GAP);
          return (
            <g key={bar.key}>
              {bar.reference !== undefined && (
                <rect
                  className={styles.reference}
                  x={x}
                  y={TOP + HEIGHT - height(bar.reference)}
                  width={BAR}
                  height={height(bar.reference)}
                  rx={3}
                />
              )}
              <rect
                className={styles.bar}
                x={x}
                y={TOP + HEIGHT - height(bar.value)}
                width={BAR}
                height={height(bar.value)}
                rx={3}
              />
              <text
                className={styles.value}
                x={x + BAR / 2}
                y={TOP + HEIGHT - Math.max(height(bar.value), height(bar.reference ?? 0)) - 5}
                textAnchor="middle"
              >
                {bar.valueText}
              </text>
              <text className={styles.label} x={x + BAR / 2} y={TOP + HEIGHT + 15} textAnchor="middle">
                {bar.label}
              </text>
            </g>
          );
        })}
      </svg>
      <table className={styles.hidden}>
        <caption>{label}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bars.map((bar) => (
            <tr key={bar.key}>
              <th scope="row">{bar.label}</th>
              <td>{bar.tableText ?? bar.valueText}</td>
              {columns[2] !== undefined && <td>{bar.reference ?? ""}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
