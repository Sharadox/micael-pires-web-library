import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { LineChart } from "@sharadox/micael-pires-web-library/line-chart";

afterEach(cleanup);
const point = (key: string, value: number) => ({ key, label: key, value, valueText: `${value} kg` });

test("a line through every point, the notable values written, every number in the table", () => {
  const { container } = render(
    <LineChart
      label="Weight"
      columns={["Date", "Weight"]}
      empty="None."
      points={[point("a", 70), point("b", 72), point("c", 69), point("d", 70.5), point("e", 71)]}
    />,
  );
  expect(container.querySelectorAll("circle")).toHaveLength(5);
  const svg = container.querySelector("svg")!.textContent!;
  expect(svg).toContain("72 kg");
  expect(svg).toContain("69 kg");
  expect(svg).not.toContain("70.5 kg");
  expect(within(screen.getByRole("table", { name: "Weight" })).getAllByRole("row")).toHaveLength(6);
});

test("one point, a flat line, and none", () => {
  const { container, rerender } = render(
    <LineChart label="Weight" columns={["Date", "Weight"]} empty="None." points={[point("a", 70)]} />,
  );
  expect(container.querySelector("circle")!.getAttribute("cx")).toBe("160");
  rerender(
    <LineChart label="Weight" columns={["Date", "Weight"]} empty="None." points={[point("a", 70), point("b", 70)]} />,
  );
  expect(container.querySelectorAll("circle")[1]!.getAttribute("cy")).toBe(
    container.querySelectorAll("circle")[0]!.getAttribute("cy"),
  );
  rerender(<LineChart label="Weight" columns={["Date", "Weight"]} empty="None." points={[]} />);
  expect(screen.getByText("None.")).toBeTruthy();
});
