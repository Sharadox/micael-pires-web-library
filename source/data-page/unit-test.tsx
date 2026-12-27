import { cleanup, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { installBrowserEnvironment } from "@sharadox/test-web-library/browser-environment";
import { DataPage } from "@sharadox/micael-pires-web-library/data-page";
import { PLAN, PROFILE } from "@sharadox/micael-pires-web-library/test-fixture/health-plan";
import { renderWithRecords } from "@sharadox/micael-pires-web-library/test-fixture/health-records";

vi.mock("@sharadox/scroll-web-library/glide", () => ({ glideTo: () => {} }));
beforeEach(() => installBrowserEnvironment());
afterEach(cleanup);

test("profile, encryption, what is stored and how, about, and every source", async () => {
  await renderWithRecords(<DataPage locale="en" plan={PLAN} />, { profile: PROFILE });
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Data");
  expect(screen.getByText("72 kg")).toBeTruthy();
  expect(screen.getByRole("button", { name: "Export" })).toBeTruthy();
  const records = screen.getByRole("heading", { name: "Your Records" }).closest("[data-card]") as HTMLElement;
  expect(within(records).getByText("End-to-End Encrypted")).toBeTruthy();
  const plan = screen.getByRole("heading", { name: "The Plan" }).closest("[data-card]") as HTMLElement;
  expect(within(plan).getByText("Not Encrypted")).toBeTruthy();
  expect(screen.getByText(/It isn't medical advice/)).toBeTruthy();
  const sources = within(screen.getByRole("list", { name: "All Sources" })).getAllByRole("link");
  expect(sources.map((link) => link.textContent)).toEqual(["A Study", "B Report"]);
});
