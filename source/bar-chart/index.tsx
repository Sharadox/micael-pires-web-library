import type { BarChartProperties } from "@sharadox/micael-pires-web-library/bar-chart/type";
import styles from "./index.module.scss";

const BAR = 28;
const GAP = 14;
const HEIGHT = 120;
const TOP = 18;
const BOTTOM = 22;
/** A generous width of one letter of a 10-unit label (about 0.64 em), so an estimated label is never narrower than drawn. */
const LETTER = 6.4;

/** A share of the largest value as a CSS width, to three decimals. */
const share = (value: number, maximum: number) => `${Math.round((value / maximum) * 100_000) / 1000}%`;

/**
 * A bar chart in the text's own color (so light and dark alike), each bar with its value written on top and its label
 * under it, an optional dashed reference behind each bar, and the same numbers in a table for screen readers.
 *
 * @example
 * <BarChart label="Sessions per Week" columns={["Week", "Done", "Planned"]} empty="No data yet."
 *   bars={[{ key: "2027-W01", label: "W01", value: 5, valueText: "5", reference: 6 }]} />
 */
export function BarChart({ label, bars, columns, empty, orientation = "vertical" }: BarChartProperties) {
  if (bars.length === 0) return <p className={styles.empty}>{empty}</p>;
  const maximum = Math.max(...bars.map((bar) => Math.max(bar.value, bar.reference ?? 0)), 1e-9);
  const slot = Math.max(BAR, Math.ceil(Math.max(...bars.map((bar) => bar.label.length)) * LETTER)) + GAP;
  const width = bars.length * slot + GAP;
  const height = (value: number) => (value / maximum) * HEIGHT;
  return (
    <figure className={styles.chart}>
      {orientation === "horizontal" ? (
        <div className={styles.rows} data-orientation="horizontal" aria-hidden="true">
          {bars.map((bar) => (
            <div key={bar.key} className={styles.row} data-bar-row="">
              <span className={styles["row-label"]}>{bar.label}</span>
              <span className={styles.track}>
                {bar.reference !== undefined && (
                  <span
                    className={styles["row-reference"]}
                    data-bar-reference=""
                    style={{ width: share(bar.reference, maximum) }}
                  />
                )}
                <span className={styles["row-bar"]} data-bar-fill="" style={{ width: share(bar.value, maximum) }} />
              </span>
              <span className={styles["row-value"]}>{bar.valueText}</span>
            </div>
          ))}
        </div>
      ) : (
        <svg
          viewBox={`0 0 ${width} ${TOP + HEIGHT + BOTTOM}`}
          aria-hidden="true"
          style={{ maxWidth: `${Math.round(width * 1.6)}px` }}
        >
          <line className={styles.axis} x1={0} x2={width} y1={TOP + HEIGHT} y2={TOP + HEIGHT} />
          {bars.map((bar, index) => {
            const x = GAP + index * slot + (slot - GAP - BAR) / 2;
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
      )}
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
