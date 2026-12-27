import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { Logo } from "@sharadox/micael-pires-web-library/logo";

afterEach(cleanup);

test("the owner's logo links home with the name, drawn in every corner style (CSS shows the chosen one)", () => {
  render(<Logo locale="pt" />);
  const link = screen.getByRole("link", { name: "Micael Pires" });
  expect(link.getAttribute("href")).toBe("/pt");
  const drawings = link.querySelectorAll("svg");
  expect(drawings).toHaveLength(3);
  for (const drawing of drawings) {
    expect(drawing.getAttribute("fill")).toBe("currentColor");
    expect(drawing.getAttribute("aria-hidden")).toBe("true");
  }
});

test("leads where it is told", () => {
  render(<Logo locale="en" href="https://micaelpires.com/en" />);
  expect(screen.getByRole("link", { name: "Micael Pires" }).getAttribute("href")).toBe("https://micaelpires.com/en");
});
