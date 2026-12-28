import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { BarChart } from "@sharadox/micael-pires-web-library/bar-chart";

afterEach(cleanup);

test("bars with their values written on them, references behind, and a table of the same numbers", () => {
  const { container } = render(
    <BarChart
      label="Sessions per Week"
      columns={["Week", "Done", "Planned"]}
      empty="No data yet."
      bars={[
        { key: "a", label: "W01", value: 5, valueText: "5", reference: 6 },
        { key: "b", label: "W02", value: 0, valueText: "0" },
      ]}
    />,
  );
  const table = screen.getByRole("table", { name: "Sessions per Week" });
  expect(
    within(table)
      .getAllByRole("row")
      .map((row) => row.textContent),
  ).toEqual(["WeekDonePlanned", "W0156", "W020"]);
  expect(container.querySelectorAll("rect")).toHaveLength(3);
  expect(container.querySelector("svg")!.textContent).toContain("W01");
});

test("without a reference column, and empty", () => {
  const { rerender } = render(
    <BarChart
      label="Distance"
      columns={["Week", "Kilometers"]}
      empty="No data yet."
      bars={[{ key: "a", label: "W01", value: 0, valueText: "0" }]}
    />,
  );
  expect(screen.getAllByRole("columnheader")).toHaveLength(2);
  rerender(<BarChart label="Distance" columns={["Week", "Kilometers"]} empty="No data yet." bars={[]} />);
  expect(screen.getByText("No data yet.")).toBeTruthy();
});

test("a short value on the bar, the exact one in the table", () => {
  const { container } = render(
    <BarChart
      label="By Kind"
      columns={["Kind", "Value"]}
      empty="None."
      bars={[{ key: "crypto", label: "Crypto", value: 1075600, valueText: "€10.8K", tableText: "€10,756.00" }]}
    />,
  );
  expect(screen.getByRole("table", { name: "By Kind" }).textContent).toContain("€10,756.00");
  expect(container.querySelector("svg")!.textContent).toContain("€10.8K");
});

const centers = (container: HTMLElement) =>
  [...container.querySelectorAll("text")]
    .filter((text) => text.getAttribute("y") === String(18 + 120 + 15))
    .map((text) => Number(text.getAttribute("x")));

test("short labels keep their 42-unit slots, so the weekly charts look the same", () => {
  const { container } = render(
    <BarChart
      label="Sessions per Week"
      columns={["Week", "Done"]}
      empty="None."
      bars={["W01", "W02", "W03"].map((week) => ({ key: week, label: week, value: 1, valueText: "1" }))}
    />,
  );
  expect(container.querySelector("svg")!.getAttribute("viewBox")).toBe("0 0 140 160");
  expect(centers(container)).toEqual([28, 70, 112]);
});

test("long labels widen every slot to the longest one, so neighbors never touch", () => {
  const labels = ["Crypto", "Stablecoins", "Stocks", "ETFs"];
  const { container } = render(
    <BarChart
      label="By Kind"
      columns={["Kind", "Value"]}
      empty="None."
      bars={labels.map((label) => ({ key: label, label, value: 1, valueText: "1" }))}
    />,
  );
  const [first, second] = centers(container);
  // Each label is at most about 0.62 em wide per letter at 10 units: "Stablecoins" needs about 68 units.
  expect(second! - first!).toBeGreaterThanOrEqual("Stablecoins".length * 6.2 + 8);
  const bar = container.querySelectorAll("rect")[0]!;
  expect(Number(bar.getAttribute("x")) + Number(bar.getAttribute("width")) / 2).toBe(first);
});

test("horizontal: each row its label, its bar sized by its value, and the value at its end", () => {
  const { container } = render(
    <BarChart
      label="By Kind"
      orientation="horizontal"
      columns={["Kind", "Value"]}
      empty="None."
      bars={[
        { key: "crypto", label: "Crypto", value: 300, valueText: "€300" },
        { key: "stablecoin", label: "Stablecoins", value: 150, valueText: "€150", reference: 200 },
      ]}
    />,
  );
  expect(container.querySelector("svg")).toBeNull();
  const chart = container.querySelector("[data-orientation='horizontal']") as HTMLElement;
  expect(chart.getAttribute("aria-hidden")).toBe("true");
  const rows = [...chart.querySelectorAll("[data-bar-row]")];
  expect(rows.map((row) => row.textContent)).toEqual(["Crypto€300", "Stablecoins€150"]);
  const fills = rows.map((row) => (row.querySelector("[data-bar-fill]") as HTMLElement).style.width);
  expect(fills).toEqual(["100%", "50%"]);
  expect((rows[1]!.querySelector("[data-bar-reference]") as HTMLElement).style.width).toBe("66.667%");
  expect(rows[0]!.querySelector("[data-bar-reference]")).toBeNull();
  expect(screen.getByRole("table", { name: "By Kind" }).textContent).toContain("Stablecoins");
});
