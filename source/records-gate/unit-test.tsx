import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import type { HealthDataValue } from "@sharadox/micael-pires-web-library/health-data/type";

const data = vi.hoisted(() => ({ value: {} as Partial<HealthDataValue> }));
vi.mock("@sharadox/micael-pires-web-library/health-data", () => ({ useHealthData: () => data.value }));
const { RecordsGate } = await import("@sharadox/micael-pires-web-library/records-gate");

afterEach(cleanup);
const gate = (status: HealthDataValue["status"], fallback?: React.ReactNode) => {
  const requestSetUp = vi.fn();
  const requestUnlock = vi.fn();
  data.value = { status, requestSetUp, requestUnlock };
  render(
    <RecordsGate locale="en" fallback={fallback}>
      <p>Records</p>
    </RecordsGate>,
  );
  return { requestSetUp, requestUnlock };
};

test("open records show the section", () => {
  gate("unlocked");
  expect(screen.getByText("Records")).toBeTruthy();
});

test("while opening, the fallback (or a skeleton), never an empty section", () => {
  gate("loading", <p>Cards without values</p>);
  expect(screen.getByText("Cards without values")).toBeTruthy();
  cleanup();
  gate("loading");
  expect(document.body.innerHTML).toContain("Opening Your Records…");
  expect(screen.queryByText("Records")).toBeNull();
});

test("locked: says so and opens the unlock dialog", () => {
  const { requestUnlock } = gate("locked");
  expect(screen.getByRole("heading", { name: "Your Data Is Locked" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Use Your Recovery Phrase" }));
  expect(requestUnlock).toHaveBeenCalled();
});

test("never set up: opens the set-up; impossible here: says why", () => {
  const { requestSetUp } = gate("empty");
  fireEvent.click(screen.getByRole("button", { name: "Set Up Encryption" }));
  expect(requestSetUp).toHaveBeenCalled();
  cleanup();
  gate("unavailable");
  expect(screen.getByRole("heading", { name: "This Browser Can't Keep Your Records" })).toBeTruthy();
});
