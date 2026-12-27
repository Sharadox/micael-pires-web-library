import type { LineChartProperties } from "@sharadox/micael-pires-web-library/line-chart/type";
import styles from "./index.module.scss";

const WIDTH = 320;
const HEIGHT = 110;
const TOP = 18;
const BOTTOM = 22;
const SIDE = 24;

/**
 * A line chart in the text's own color (so light and dark alike): the line, a dot per point, the first, last, lowest
 * and highest values written beside their dots, the first and last labels under the line, and every number in a table
 * for screen readers.
 *
 * @example
 * <LineChart label="Weight" columns={["Date", "Weight"]} empty="No data yet."
 *   points={[{ key: "2027-01-04", label: "Jan 4", value: 70.2, valueText: "70.2 kg" }]} />
 */
export function LineChart({ label, points, columns, empty }: LineChartProperties) {
  if (points.length === 0) return <p className={styles.empty}>{empty}</p>;
  const values = points.map((point) => point.value);
  const lowest = Math.min(...values);
  const highest = Math.max(...values);
  const range = highest - lowest || 1;
  const x = (index: number) =>
    points.length === 1 ? WIDTH / 2 : SIDE + (index / (points.length - 1)) * (WIDTH - SIDE * 2);
  const y = (value: number) => TOP + HEIGHT - ((value - lowest) / range) * HEIGHT * (highest === lowest ? 0.5 : 1);
  const written = new Set([0, points.length - 1, values.indexOf(lowest), values.indexOf(highest)]);
  const last = points.length - 1;
  return (
    <figure className={styles.chart}>
      <svg viewBox={`0 0 ${WIDTH} ${TOP + HEIGHT + BOTTOM}`} aria-hidden="true">
        <line className={styles.axis} x1={0} x2={WIDTH} y1={TOP + HEIGHT} y2={TOP + HEIGHT} />
        <polyline
          className={styles.line}
          points={points.map((point, index) => `${x(index)},${y(point.value)}`).join(" ")}
        />
        {points.map((point, index) => (
          <g key={point.key}>
            <circle className={styles.point} cx={x(index)} cy={y(point.value)} r={3} />
            {written.has(index) && (
              <text
                className={styles.value}
                x={x(index)}
                y={y(point.value) - 7}
                textAnchor={last > 0 && index === last ? "end" : last > 0 && index === 0 ? "start" : "middle"}
              >
                {point.valueText}
              </text>
            )}
          </g>
        ))}
        <text className={styles.label} x={x(0)} y={TOP + HEIGHT + 15} textAnchor={last === 0 ? "middle" : "start"}>
          {points[0]!.label}
        </text>
        {last > 0 && (
          <text className={styles.label} x={x(last)} y={TOP + HEIGHT + 15} textAnchor="end">
            {points[last]!.label}
          </text>
        )}
      </svg>
      <table className={styles.hidden}>
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col">{columns[0]}</th>
            <th scope="col">{columns[1]}</th>
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.key}>
              <th scope="row">{point.label}</th>
              <td>{point.valueText}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
