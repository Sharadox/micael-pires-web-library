import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { SourceList } from "@sharadox/micael-pires-web-library/source-list";
import { PLAN } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";

afterEach(cleanup);

test("each source links out in a new tab, with its authors, publication, year and finding", () => {
  render(
    <SourceList
      locale="en"
      sources={[
        ...PLAN.trainingSources,
        ...PLAN.nutritionSources,
        { identifier: "c", title: "C", authors: "Group C", address: "https://example.org/c" },
      ]}
      label="Sources"
    />,
  );
  const list = screen.getByRole("list", { name: "Sources" });
  const link = within(list).getByRole("link", { name: "A Study" });
  expect(link.getAttribute("href")).toBe("https://doi.org/10.1/a");
  expect(link.getAttribute("target")).toBe("_blank");
  expect(screen.getByText("Someone A · A Journal · 2020")).toBeTruthy();
  expect(screen.getByText("What it found.")).toBeTruthy();
  expect(screen.getByText("Group C")).toBeTruthy();
});
