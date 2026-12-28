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
